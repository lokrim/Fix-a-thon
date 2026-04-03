const fs = require('fs');
const path = require('path');

// ---------------------------------------------------------------------------
//  Terminal Formatting
// ---------------------------------------------------------------------------
const S = {
    reset:   "\x1b[0m",
    bold:    "\x1b[1m",
    dim:     "\x1b[2m",
    green:   "\x1b[32m",
    red:     "\x1b[31m",
    yellow:  "\x1b[33m",
    cyan:    "\x1b[36m",
    magenta: "\x1b[35m",
    white:   "\x1b[37m",
};

function read(relPath) {
    const full = path.join(__dirname, relPath);
    if (!fs.existsSync(full)) return null;
    return fs.readFileSync(full, 'utf8');
}

// ---------------------------------------------------------------------------
//  Bug Definitions — weighted by difficulty
//  Beginner      : 10 pts each  (20 bugs = 200)
//  Intermediate  : 15 pts each  (20 bugs = 300)
//  Advanced      : 20 pts each  (10 bugs = 200)
//  Security      : 20 pts each  ( 7 bugs = 140)
//  Performance   : 20 pts each  ( 4 bugs =  80)
//  DevOps        : 16 pts each  ( 5 bugs =  80)
//  TOTAL                                  = 1000
// ---------------------------------------------------------------------------
const categories = [
    // ===================================================================
    //  BEGINNER BUGS  (10 pts each, 200 total)
    // ===================================================================
    {
        name: "BEGINNER BUGS",
        weight: 10,
        maxPoints: 200,
        tests: [
            {
                id: 1,
                title: "User.js  -  type: String (capital S)",
                file: "backend/models/User.js",
                check: (c) => /type:\s*String/.test(c) && !/type:\s*string\b/.test(c),
            },
            {
                id: 2,
                title: "Task.js  -  'in-progress' in status enum",
                file: "backend/models/Task.js",
                check: (c) => /['"]in-progress['"]/.test(c),
            },
            {
                id: 3,
                title: "auth.js  -  Authorization header extraction",
                file: "backend/middleware/auth.js",
                check: (c) => {
                    const ok = /req\.header\(['"]Authorization['"]\)/i.test(c) ||
                               /req\.headers\[['"]authorization['"]\]/i.test(c);
                    const noBad = !/req\.header\(['"]auth['"]\)\s*$/.test(c);
                    return ok && noBad;
                },
            },
            {
                id: 4,
                title: "authRoutes.js  -  express import & Router setup",
                file: "backend/routes/authRoutes.js",
                check: (c) => /require\(['"]express['"]\)/.test(c) &&
                              /Router\(\)/.test(c),
            },
            {
                id: 5,
                title: "taskController.js  -  res.json() for task creation",
                file: "backend/controllers/taskController.js",
                check: (c) => {
                    const section = (c.split('exports.createTask')[1] || '').split('exports.')[0];
                    return /res\.json\(/.test(section) && !/res\.send\(["']/.test(section);
                },
            },
            {
                id: 6,
                title: "main.jsx  -  createRoot (not createRot)",
                file: "frontend/src/main.jsx",
                check: (c) => /createRoot/.test(c) && !/createRot/.test(c),
            },
            {
                id: 7,
                title: "Navbar.jsx  -  Link import from react-router-dom",
                file: "frontend/src/components/Navbar.jsx",
                check: (c) => /import\s+.*\{[^}]*Link[^}]*\}.*from\s+['"]react-router-dom['"]/.test(c),
            },
            {
                id: 8,
                title: "Sidebar.jsx  -  className instead of class",
                file: "frontend/src/components/Sidebar.jsx",
                check: (c) => /className=/.test(c) && !/\sclass=/.test(c),
            },
            {
                id: 9,
                title: "TaskCard.jsx  -  props destructured as ({task})",
                file: "frontend/src/components/TaskCard.jsx",
                check: (c) => /TaskCard\s*=\s*\(\s*\{/.test(c),
            },
            {
                id: 10,
                title: "Login.jsx  -  useState import",
                file: "frontend/src/pages/Login.jsx",
                check: (c) => /import\s+.*useState.*from\s+['"]react['"]/.test(c),
            },
            {
                id: 11,
                title: "Login.jsx  -  useState array destructuring",
                file: "frontend/src/pages/Login.jsx",
                check: (c) => /const\s*\[\s*email\s*,\s*setEmail\s*\]\s*=\s*useState/.test(c),
            },
            {
                id: 12,
                title: "Login.jsx  -  onChange uses e.target.value",
                file: "frontend/src/pages/Login.jsx",
                check: (c) => /setEmail\(e\.target\.value\)/.test(c),
            },
            {
                id: 13,
                title: "Login.jsx  -  e.preventDefault() in handler",
                file: "frontend/src/pages/Login.jsx",
                check: (c) => /e\.preventDefault\(\)/.test(c),
            },
            {
                id: 14,
                title: "Register.jsx  -  /api/auth/register route",
                file: "frontend/src/pages/Register.jsx",
                check: (c) => /\/api\/auth\/register/.test(c),
            },
            {
                id: 15,
                title: "Workspace.jsx  -  useFetch destructuring order",
                file: "frontend/src/pages/Workspace.jsx",
                check: (c) => {
                    return /\{\s*(loading|error|data)\s*,/.test(c) ||
                           /\[\s*loading\s*,\s*error\s*,\s*data\s*\]/.test(c);
                },
            },
            {
                id: 16,
                title: "Workspace.jsx  -  handleDelete not called on render",
                file: "frontend/src/pages/Workspace.jsx",
                check: (c) => {
                    return !/onClick=\{handleDelete\(\)\}/.test(c) &&
                           (/onClick=\{handleDelete\}/.test(c) ||
                            /onClick=\{\s*\(\)\s*=>/.test(c));
                },
            },
            {
                id: 17,
                title: ".env  -  VITE_API_URL matches api.js usage",
                file: "frontend/.env",
                check: (c) => /^VITE_API_URL\s*=/m.test(c),
            },
            {
                id: 18,
                title: "authContext.jsx  -  AuthContext exported",
                file: "frontend/src/store/authContext.jsx",
                check: (c) => /export\s+(var|const|let|default)\s+.*AuthContext/.test(c) ||
                              /export\s*\{[^}]*AuthContext/.test(c),
            },
            {
                id: 19,
                title: "server.js  -  process.env.PORT || 5000",
                file: "backend/server.js",
                check: (c) => /process\.env\.PORT\s*\|\|\s*5000/.test(c) &&
                              !/5000\s*\|\|\s*process\.env\.PORT/.test(c),
            },
            {
                id: 20,
                title: "workspaceController.js  -  req.params (not parms)",
                file: "backend/controllers/workspaceController.js",
                check: (c) => /req\.params\.id/.test(c) && !/req\.parms/i.test(c),
            },
        ],
    },

    // ===================================================================
    //  INTERMEDIATE BUGS  (15 pts each, 300 total)
    // ===================================================================
    {
        name: "INTERMEDIATE BUGS",
        weight: 15,
        maxPoints: 300,
        tests: [
            {
                id: 21,
                title: "server.js  -  Error handler after routes + next param",
                file: "backend/server.js",
                check: (c) => {
                    const hasNext = /\(err,\s*req,\s*res,\s*next\)/.test(c);
                    const lastRoute = c.lastIndexOf("app.use('/api/");
                    const errHandler = c.search(/\(err,\s*req,\s*res/);
                    return hasNext && errHandler > lastRoute;
                },
            },
            {
                id: 22,
                title: "workspaceController.js  -  { new: true } in update",
                file: "backend/controllers/workspaceController.js",
                check: (c) => /\{\s*new:\s*true\s*\}/.test(c),
            },
            {
                id: 23,
                title: "workspaceController.js  -  delete by _id",
                file: "backend/controllers/workspaceController.js",
                check: (c) => {
                    const del = (c.split('deleteWorkspace')[1] || '');
                    return (/findByIdAndDelete/.test(del) ||
                            /findOneAndDelete\(\s*\{\s*_id/.test(del)) &&
                           !/findOneAndDelete\(\s*\{\s*name/.test(del);
                },
            },
            {
                id: 24,
                title: "taskController.js  -  await Promise.all([...])",
                file: "backend/controllers/taskController.js",
                check: (c) => /await\s+Promise\.all\(\s*\[/.test(c),
            },
            {
                id: 25,
                title: "taskController.js  -  findByIdAndDelete / deleteOne",
                file: "backend/controllers/taskController.js",
                check: (c) => {
                    const del = (c.split('deleteTask')[1] || '');
                    return /findByIdAndDelete|deleteOne|findOneAndDelete/.test(del) &&
                           !/Task\.delete\(/.test(del);
                },
            },
            {
                id: 26,
                title: "taskController.js  -  try/catch in createTask",
                file: "backend/controllers/taskController.js",
                check: (c) => {
                    const section = (c.split('exports.createTask')[1] || '').split('exports.')[0];
                    return /try\s*\{/.test(section) && /catch\s*\(/.test(section);
                },
            },
            {
                id: 27,
                title: "notificationController.js  -  Date object comparison",
                file: "backend/controllers/notificationController.js",
                check: (c) => /new\s+Date\(/.test(c) && !/>\s*['"]/.test(c),
            },
            {
                id: 28,
                title: "useFetch.js  -  Effect cleanup (memory leak fix)",
                file: "frontend/src/hooks/useFetch.js",
                check: (c) => /return\s*\(\)\s*=>/.test(c) ||
                              /AbortController/.test(c),
            },
            {
                id: 29,
                title: "useFetch.js  -  Returns object { loading, error, data }",
                file: "frontend/src/hooks/useFetch.js",
                check: (c) => /return\s*\{/.test(c) &&
                              /loading/.test(c) && /error/.test(c) && /data/.test(c),
            },
            {
                id: 30,
                title: "taskContext.jsx  -  Immutable state update (no .push)",
                file: "frontend/src/store/taskContext.jsx",
                check: (c) => !/tasks\.push\(/.test(c) &&
                              (/setTasks\(\s*\[\s*\.\.\./.test(c) || /setTasks\(\s*\(?prev/.test(c)),
            },
            {
                id: 31,
                title: "NotificationDropdown.jsx  -  Null guard on .length",
                file: "frontend/src/components/NotificationDropdown.jsx",
                check: (c) => /notifications\?\.\s*length/.test(c) ||
                              /notifications\s*&&\s*notifications\.length/.test(c) ||
                              /!\s*notifications\s*\|\|/.test(c) ||
                              /Array\.isArray/.test(c),
            },
            {
                id: 32,
                title: "NotificationDropdown.jsx  -  Proper unique React key",
                file: "frontend/src/components/NotificationDropdown.jsx",
                check: (c) => {
                    const hasArrayIter = /\.map\(/.test(c);
                    const usesIdKey = /key=\{[^}]*(_id|\.id|\.key)/.test(c);
                    return hasArrayIter && usesIdKey;
                },
            },
            {
                id: 33,
                title: "ErrorBoundary.jsx  -  Renders fallback UI (not null)",
                file: "frontend/src/components/ErrorBoundary.jsx",
                check: (c) => {
                    const errBlock = (c.split('hasError')[2] || '');
                    return !/return\s+null/.test(errBlock) &&
                           /return\s*\(?\s*</.test(errBlock);
                },
            },
            {
                id: 34,
                title: "TaskCard.jsx  -  Drag setData uses valid ID",
                file: "frontend/src/components/TaskCard.jsx",
                check: (c) => /setData\([^)]*task\._id/.test(c) ||
                              /setData\([^)]*task\.id/.test(c) &&
                              /\(\s*\{\s*task\s*\}/.test(c),
            },
            {
                id: 35,
                title: "Dashboard.jsx  -  useEffect has dependency array",
                file: "frontend/src/pages/Dashboard.jsx",
                check: (c) => {
                    const matches = c.match(/useEffect\(\s*\(\)\s*=>\s*\{[\s\S]*?\}\s*,\s*(\[[^\]]*\])\s*\)/g);
                    return matches !== null && matches.length > 0;
                },
            },
            {
                id: 36,
                title: "Dashboard.jsx  -  Race condition handling",
                file: "frontend/src/pages/Dashboard.jsx",
                check: (c) => /AbortController|abort\(\)|cancelled|isCurrent|ignore/.test(c),
            },
            {
                id: 37,
                title: "Workspace.jsx  -  Stale closure in setTimeout fixed",
                file: "frontend/src/pages/Workspace.jsx",
                check: (c) => {
                    const hasTimeout = /setTimeout/.test(c);
                    if (!hasTimeout) return true;
                    return /useRef/.test(c) || /membersRef/.test(c) ||
                           /\[.*members.*\]\s*\)\s*;?\s*$/.test(c);
                },
            },
            {
                id: 38,
                title: "AdminPanel.jsx  -  Pagination not reset on keystroke",
                file: "frontend/src/pages/AdminPanel.jsx",
                check: (c) => {
                    // Bug: useEffect contains setPage(1) that fires on every filter change
                    // Fixed: setPage(1) should not be inside useEffect triggered by filter
                    const hasSetPage1InEffect = /useEffect\([\s\S]*?setPage\s*\(\s*1\s*\)[\s\S]*?\[.*filter/.test(c);
                    return !hasSetPage1InEffect;
                },
            },
            {
                id: 39,
                title: "authContext.jsx  -  Conditional fetch (guard with token)",
                file: "frontend/src/store/authContext.jsx",
                check: (c) => {
                    const effect = (c.match(/useEffect\([\s\S]*?\)\s*;?/g) || []).join('');
                    return /token/.test(effect) || /if\s*\(/.test(effect);
                },
            },
            {
                id: 40,
                title: "App.jsx  -  BrowserRouter wrapping Routes",
                file: "frontend/src/App.jsx",
                check: (c) => /BrowserRouter|HashRouter/.test(c),
            },
        ],
    },

    // ===================================================================
    //  ADVANCED ARCHITECTURE BUGS  (20 pts each, 200 total)
    // ===================================================================
    {
        name: "ADVANCED ARCHITECTURE",
        weight: 20,
        maxPoints: 200,
        tests: [
            {
                id: 41,
                title: "server.js  -  DB connection via config/db.js",
                file: "backend/server.js",
                check: (c) => /require\(['"]\.\/config\/db['"]\)/.test(c) &&
                              !/mongoose\.connect\(/.test(c),
            },
            {
                id: 42,
                title: "authRoutes.js  -  Login uses authController",
                file: "backend/routes/authRoutes.js",
                check: (c) => /authController\.loginUser/.test(c) &&
                              !/router\.(post|get)\(['"]\/login['"].*async/.test(c),
            },
            {
                id: 43,
                title: "workspaceController.js  -  No side-effects in GET",
                file: "backend/controllers/workspaceController.js",
                check: (c) => {
                    const get = (c.split('getWorkspaceMembers')[1] || '').split('exports.')[0];
                    return !/email|welcome/i.test(get);
                },
            },
            {
                id: 44,
                title: "adminController.js  -  No ui_metadata in response",
                file: "backend/controllers/adminController.js",
                check: (c) => !/ui_metadata/.test(c),
            },
            {
                id: 45,
                title: "taskRoutes.js  -  No route-level User middleware",
                file: "backend/routes/taskRoutes.js",
                check: (c) => !/router\.use\(/.test(c) || !/User\.findById/.test(c),
            },
            {
                id: 46,
                title: "helpers.js  -  Uses jsonwebtoken (not hand-rolled)",
                file: "backend/utils/helpers.js",
                check: (c) => /require\(['"]jsonwebtoken['"]\)/.test(c) &&
                              !/base64url/.test(c),
            },
            {
                id: 47,
                title: "store/index.jsx  -  Memoized / split providers",
                file: "frontend/src/store/index.jsx",
                check: (c) => /useMemo|React\.memo|memo\(|useCallback/.test(c) ||
                              !/AuthProvider[\s\S]*TaskProvider/.test(c),
            },
            {
                id: 48,
                title: "Navbar.jsx  -  Search state isolated / debounced",
                file: "frontend/src/components/Navbar.jsx",
                check: (c) => /useDeferredValue|useTransition|debounce|React\.memo|memo\(|SearchComponent|SearchBar/.test(c),
            },
            {
                id: 49,
                title: "authController.js  -  loginUser implemented",
                file: "backend/controllers/authController.js",
                check: (c) => {
                    const fn = (c.split('loginUser')[1] || '').split('exports.')[0];
                    return !/Method moved/.test(fn) && /findOne|User\.find/.test(fn);
                },
            },
            {
                id: 50,
                title: "Workspace.js  -  Dynamic isDefault logic",
                file: "backend/models/Workspace.js",
                check: (c) => !/default:\s*false/.test(c) || /function|=>/.test(c),
            },
        ],
    },

    // ===================================================================
    //  SECURITY VULNERABILITIES  (20 pts each, 140 total)
    // ===================================================================
    {
        name: "SECURITY VULNERABILITIES",
        weight: 20,
        maxPoints: 140,
        tests: [
            {
                id: 51,
                title: "auth.js  -  JWT secret from env variable",
                file: "backend/middleware/auth.js",
                check: (c) => /process\.env/.test(c) && !/supersecretkey123/.test(c),
            },
            {
                id: 52,
                title: "authController.js  -  bcrypt password hashing",
                file: "backend/controllers/authController.js",
                check: (c) => /bcrypt\.hash\(|bcrypt\.hashSync\(/.test(c),
            },
            {
                id: 53,
                title: "authController.js  -  JWT expiration set",
                file: "backend/controllers/authController.js",
                check: (c) => /expiresIn/.test(c),
            },
            {
                id: 54,
                title: "adminRoutes.js  -  Auth middleware on routes",
                file: "backend/routes/adminRoutes.js",
                check: (c) => /auth/.test(c) && /require.*middleware/.test(c),
            },
            {
                id: 55,
                title: "taskController.js  -  Sanitized query input",
                file: "backend/controllers/taskController.js",
                check: (c) => {
                    const get = (c.split('exports.getTasks')[1] || '').split('exports.')[0];
                    return !/Task\.find\(\s*req\.query\s*\)/.test(get);
                },
            },
            {
                id: 56,
                title: "adminController.js  -  Excludes password from response",
                file: "backend/controllers/adminController.js",
                check: (c) => /\.select\(\s*['"](?:-password|[^'"]*-password)['"]\s*\)/.test(c),
            },
            {
                id: 57,
                title: "TaskCard.jsx  -  No dangerouslySetInnerHTML",
                file: "frontend/src/components/TaskCard.jsx",
                check: (c) => !/dangerouslySetInnerHTML/.test(c),
            },
        ],
    },

    // ===================================================================
    //  PERFORMANCE ISSUES  (20 pts each, 80 total)
    // ===================================================================
    {
        name: "PERFORMANCE ISSUES",
        weight: 20,
        maxPoints: 80,
        tests: [
            {
                id: 58,
                title: "workspaceController.js  -  .populate() instead of N+1",
                file: "backend/controllers/workspaceController.js",
                check: (c) => {
                    const members = (c.split('getWorkspaceMembers')[1] || '').split('exports.')[0];
                    return /\.populate\(/.test(members) &&
                           !/for\s*\(/.test(members);
                },
            },
            {
                id: 59,
                title: "adminController.js  -  Correct pagination offset",
                file: "backend/controllers/adminController.js",
                check: (c) => /\(\s*page\s*-\s*1\s*\)\s*\*\s*limit/.test(c),
            },
            {
                id: 60,
                title: "api.js  -  No infinite 401 retry loop",
                file: "frontend/src/utils/api.js",
                check: (c) => !/return\s+api\.request\(\s*error\.config\s*\)/.test(c),
            },
            {
                id: 61,
                title: "main.jsx  -  StrictMode effects handled properly",
                file: "frontend/src/main.jsx",
                check: (c) => {
                    const hasSM = /StrictMode/.test(c);
                    if (!hasSM) return false;
                    const hookFile = read("frontend/src/hooks/useFetch.js");
                    return hookFile && /return\s*\(\)\s*=>/.test(hookFile);
                },
            },
        ],
    },

    // ===================================================================
    //  DEVOPS PROBLEMS  (16 pts each, 80 total)
    // ===================================================================
    {
        name: "DEVOPS PROBLEMS",
        weight: 16,
        maxPoints: 80,
        tests: [
            {
                id: 62,
                title: "vite.config.js  -  HTTP proxy to correct port",
                file: "frontend/vite.config.js",
                check: (c) => /http:\/\/localhost:5000/.test(c) &&
                              !/https:\/\/localhost/.test(c),
            },
            {
                id: 63,
                title: ".env  -  No leaked secret keys",
                file: "frontend/.env",
                check: (c) => !/REACT_APP_API_SECRET_KEY/.test(c) &&
                              !/SECRET/.test(c),
            },
            {
                id: 64,
                title: "backend .env  -  No REACT_APP_ prefix variables",
                file: "backend/.env",
                check: (c) => !/REACT_APP_/.test(c),
            },
            {
                id: 65,
                title: "config/db.js  -  Uses process.env for MongoDB URI",
                file: "backend/config/db.js",
                check: (c) => /process\.env/.test(c),
            },
            {
                id: 66,
                title: "authRoutes.js  -  Correct cookie SameSite + secure",
                file: "backend/routes/authRoutes.js",
                check: (c) => {
                    const hasSameSite = /sameSite\s*:\s*['"](?:Strict|Lax|None)['"]/i.test(c);
                    const hasSecure   = /secure\s*:\s*(?:true|process\.env)/.test(c);
                    return hasSameSite || hasSecure;
                },
            },
        ],
    },
];

// ---------------------------------------------------------------------------
//  Runner
// ---------------------------------------------------------------------------
function pad(str, len) {
    return str.length >= len ? str : str + ' '.repeat(len - str.length);
}

function padStart(str, len) {
    str = String(str);
    return str.length >= len ? str : ' '.repeat(len - str.length) + str;
}

function line(char, len) {
    return char.repeat(len);
}

function runGrader() {
    const W = 64;
    const divider = line('=', W);
    const thinDiv = line('-', W);

    console.log();
    console.log(`${S.cyan}${S.bold}${divider}`);
    console.log(`  FIXATHON AUTOMATED GRADER  v2.0`);
    console.log(`${divider}${S.reset}`);
    console.log();

    let totalScore   = 0;
    let totalPassed  = 0;
    let totalFailed  = 0;
    const sectionResults = [];

    for (const cat of categories) {
        console.log(`${S.bold}${S.white}  SECTION: ${cat.name}  (${cat.weight} pts each, ${cat.maxPoints} max)${S.reset}`);
        console.log(`  ${thinDiv}`);

        let sectionScore  = 0;
        let sectionPassed = 0;

        for (const test of cat.tests) {
            const content = read(test.file);

            if (content === null) {
                console.log(`  ${S.red}[FAIL]${S.reset}  ${S.dim}--${S.reset}    ${S.red}#${padStart(test.id, 2)}${S.reset}  ${test.title}  ${S.dim}(file missing)${S.reset}`);
                totalFailed++;
                continue;
            }

            let passed = false;
            try {
                passed = test.check(content);
            } catch (_) {
                passed = false;
            }

            if (passed) {
                console.log(`  ${S.green}[PASS]${S.reset}  ${S.green}+${padStart(cat.weight, 2)}${S.reset}   #${padStart(test.id, 2)}  ${test.title}`);
                sectionScore += cat.weight;
                sectionPassed++;
                totalPassed++;
            } else {
                console.log(`  ${S.red}[FAIL]${S.reset}  ${S.dim}--${S.reset}    ${S.red}#${padStart(test.id, 2)}${S.reset}  ${test.title}`);
                totalFailed++;
            }
        }

        totalScore += sectionScore;
        sectionResults.push({
            name: cat.name,
            scored: sectionScore,
            max: cat.maxPoints,
            passed: sectionPassed,
            total: cat.tests.length,
        });

        console.log(`  ${thinDiv}`);
        console.log(`  ${S.bold}Section: ${sectionScore} / ${cat.maxPoints}${S.reset}   (${sectionPassed}/${cat.tests.length} passed)`);
        console.log();
    }

    // Summary
    const total = totalPassed + totalFailed;
    const pct   = Math.round((totalScore / 1000) * 100);

    console.log(`${S.cyan}${S.bold}${divider}`);
    console.log(`  RESULTS SUMMARY`);
    console.log(`${divider}${S.reset}`);
    console.log();

    for (const r of sectionResults) {
        const label = pad(`  ${r.name}:`, 32);
        const score = padStart(r.scored, 4);
        console.log(`${label}${score} / ${padStart(r.max, 4)}   (${r.passed}/${r.total} bugs fixed)`);
    }

    console.log();
    console.log(`  ${thinDiv}`);

    const scoreColor = totalScore >= 800 ? S.green :
                       totalScore >= 500 ? S.yellow : S.red;

    console.log(`${S.bold}  TOTAL SCORE:${S.reset}              ${scoreColor}${S.bold}${padStart(totalScore, 4)} / 1000${S.reset}  (${pct}%)`);
    console.log(`${S.bold}  BUGS FIXED:${S.reset}               ${padStart(totalPassed, 4)} / ${total}`);
    console.log();

    if (totalScore === 1000) {
        console.log(`${S.green}${S.bold}  STATUS: ALL BUGS RESOLVED. Full score achieved.${S.reset}`);
    } else if (totalScore >= 800) {
        console.log(`${S.green}  STATUS: Excellent progress. Minor issues remain.${S.reset}`);
    } else if (totalScore >= 500) {
        console.log(`${S.yellow}  STATUS: Good progress. Several bugs still outstanding.${S.reset}`);
    } else if (totalScore >= 200) {
        console.log(`${S.yellow}  STATUS: Getting started. Focus on beginner bugs first.${S.reset}`);
    } else {
        console.log(`${S.red}  STATUS: Early stage. See the roadmap for recommended fix order.${S.reset}`);
    }

    console.log();
    console.log(`${S.cyan}${S.bold}${divider}${S.reset}`);
    console.log();
}

runGrader();
