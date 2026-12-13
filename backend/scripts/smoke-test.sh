#!/usr/bin/env bash
# End-to-end smoke test for the DevTech API.
# Usage: bash scripts/smoke-test.sh   (API must be running on :4000)
set -euo pipefail

BASE=http://localhost:4000/api
ADMIN_EMAIL=${ADMIN_EMAIL:-admin@devtech.gh}
ADMIN_PASSWORD=${ADMIN_PASSWORD:-ChangeMe123!}
STAMP=$(date +%s)

pass() { printf 'PASS  %s\n' "$1"; }
fail() { printf 'FAIL  %s\n' "$1"; exit 1; }

# Read a dotted path from JSON on stdin, e.g. `json registration.id`
json() {
  node -e '
    let raw = ""
    process.stdin.on("data", (chunk) => { raw += chunk })
    process.stdin.on("end", () => {
      const value = process.argv[1].split(".").reduce((node, key) => (node == null ? node : node[key]), JSON.parse(raw))
      process.stdout.write(value == null ? "" : String(value))
    })
  ' "$1"
}

# Health
curl -fsS "$BASE/health" >/dev/null || fail "health check"
pass "health check"

# Public enquiry
ENQUIRY=$(curl -fsS -X POST "$BASE/enquiries" -H 'Content-Type: application/json' \
  -d "{\"formType\":\"general\",\"name\":\"Smoke Test\",\"email\":\"smoke$STAMP@example.com\",\"phone\":\"+233201234567\",\"service\":\"Website development\",\"message\":\"Automated test enquiry $STAMP\"}")
ENQUIRY_ID=$(printf '%s' "$ENQUIRY" | json enquiry.id)
[ -n "$ENQUIRY_ID" ] || fail "create enquiry"
pass "create enquiry (id $ENQUIRY_ID)"

# Public registration
REG=$(curl -fsS -X POST "$BASE/registrations" -H 'Content-Type: application/json' \
  -d "{\"fullName\":\"Smoke Test\",\"email\":\"smoke$STAMP@example.com\",\"phone\":\"+233201234567\",\"programme\":\"Starter programme\",\"ageGroup\":\"10 – 13\",\"message\":\"Automated test $STAMP\"}")
REG_ID=$(printf '%s' "$REG" | json registration.id)
[ -n "$REG_ID" ] || fail "create registration"
pass "create registration (id $REG_ID)"

# Login
LOGIN=$(curl -fsS -X POST "$BASE/auth/login" -H 'Content-Type: application/json' \
  -d "{\"email\":\"$ADMIN_EMAIL\",\"password\":\"$ADMIN_PASSWORD\"}")
TOKEN=$(printf '%s' "$LOGIN" | json token)
[ -n "$TOKEN" ] || fail "login"
pass "admin login"

AUTH="Authorization: Bearer $TOKEN"

# Bad login must fail
CODE=$(curl -s -o /dev/null -w '%{http_code}' -X POST "$BASE/auth/login" -H 'Content-Type: application/json' \
  -d '{"email":"admin@devtech.gh","password":"wrong-password"}')
[ "$CODE" = "401" ] || fail "reject bad password (got $CODE)"
pass "reject bad password"

# Admin lists
curl -fsS -H "$AUTH" "$BASE/enquiries" | grep -q "Smoke Test" || fail "list enquiries"
pass "list enquiries"
curl -fsS -H "$AUTH" "$BASE/registrations" | grep -q "Smoke Test" || fail "list registrations"
pass "list registrations"

# Status change
curl -fsS -X PATCH -H "$AUTH" -H 'Content-Type: application/json' \
  -d '{"status":"read"}' "$BASE/enquiries/$ENQUIRY_ID" | grep -q '"status":"read"' || fail "update enquiry status"
pass "update enquiry status"

# Course CRUD + public visibility
COURSE=$(curl -fsS -X POST -H "$AUTH" -H 'Content-Type: application/json' \
  -d "{\"title\":\"Smoke Course $STAMP\",\"summary\":\"Test\",\"level\":\"maker\",\"status\":\"published\"}" "$BASE/courses")
COURSE_ID=$(printf '%s' "$COURSE" | json course.id)
COURSE_SLUG=$(printf '%s' "$COURSE" | json course.slug)
curl -fsS "$BASE/courses/$COURSE_SLUG" | grep -q "Smoke Course" || fail "public course detail"
pass "course create and public detail"

# Post: draft hidden publicly, visible after publishing
POST=$(curl -fsS -X POST -H "$AUTH" -H 'Content-Type: application/json' \
  -d "{\"title\":\"Smoke Post $STAMP\",\"content\":\"Body $STAMP\",\"status\":\"draft\"}" "$BASE/posts")
POST_ID=$(printf '%s' "$POST" | json post.id)
[ -n "$POST_ID" ] || fail "create draft post"
if curl -fsS "$BASE/posts?search=Smoke%20Post%20$STAMP" | grep -q "Smoke Post $STAMP"; then
  fail "draft post should not be public"
fi
pass "draft post hidden from public"
curl -fsS -X PATCH -H "$AUTH" -H 'Content-Type: application/json' \
  -d '{"status":"published"}' "$BASE/posts/$POST_ID" | grep -q '"status":"published"' || fail "publish post"
curl -fsS "$BASE/posts?search=Smoke%20Post%20$STAMP" | grep -q "Smoke Post $STAMP" || fail "published post public"
pass "publish post and public list"

# Notification (broadcast)
curl -fsS -X POST -H "$AUTH" -H 'Content-Type: application/json' \
  -d "{\"title\":\"Smoke notice\",\"body\":\"Hello $STAMP\"}" "$BASE/notifications" >/dev/null || fail "create notification"
curl -fsS -H "$AUTH" "$BASE/notifications" | grep -q "Smoke notice" || fail "list notifications"
pass "notifications"

# Analytics
curl -fsS -H "$AUTH" "$BASE/analytics/summary" | grep -q '"registrations"' || fail "analytics"
pass "analytics summary"

# Permission check: no token on admin route
CODE=$(curl -s -o /dev/null -w '%{http_code}' "$BASE/users")
[ "$CODE" = "401" ] || fail "admin route requires token (got $CODE)"
pass "admin route requires token"

# Validation check: bad email rejected
CODE=$(curl -s -o /dev/null -w '%{http_code}' -X POST "$BASE/enquiries" -H 'Content-Type: application/json' \
  -d '{"name":"Bad","email":"not-an-email","message":"Test"}')
[ "$CODE" = "400" ] || fail "reject invalid email (got $CODE)"
pass "reject invalid email"

# Cleanup
curl -fsS -X DELETE -H "$AUTH" "$BASE/enquiries/$ENQUIRY_ID" >/dev/null || fail "delete enquiry"
curl -fsS -X DELETE -H "$AUTH" "$BASE/registrations/$REG_ID" >/dev/null || fail "delete registration"
curl -fsS -X DELETE -H "$AUTH" "$BASE/posts/$POST_ID" >/dev/null || fail "delete post"
curl -fsS -X DELETE -H "$AUTH" "$BASE/courses/$COURSE_ID" >/dev/null || fail "delete course"
pass "cleanup"

echo "All smoke tests passed."
