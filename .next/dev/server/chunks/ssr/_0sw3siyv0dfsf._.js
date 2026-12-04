(()=>{"use strict";module.exports=["[project]/components/NotableAlumniSection.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>NotableAlumniSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/data.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
function NotableAlumniSection({ compact = false }) {
    const [expandedId, setExpandedId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "notable-grid",
        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["notableAlumni"].map((person)=>{
            const isExpanded = expandedId === person.id;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "notable-card-wrap",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                    className: "notable-card",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: `${basePath}${person.image}`,
                            alt: `${person.name} — ${person.designation}`
                        }, void 0, false, {
                            fileName: "[project]/components/NotableAlumniSection.tsx",
                            lineNumber: 17,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "notable-card-body",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("hgroup", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            children: person.name
                                        }, void 0, false, {
                                            fileName: "[project]/components/NotableAlumniSection.tsx",
                                            lineNumber: 23,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "notable-role",
                                            children: person.designation
                                        }, void 0, false, {
                                            fileName: "[project]/components/NotableAlumniSection.tsx",
                                            lineNumber: 24,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/NotableAlumniSection.tsx",
                                    lineNumber: 22,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: `notable-desc${!compact || isExpanded ? " expanded" : ""}`,
                                    children: person.description
                                }, void 0, false, {
                                    fileName: "[project]/components/NotableAlumniSection.tsx",
                                    lineNumber: 26,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                                    children: [
                                        compact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "btn crimson",
                                            "aria-expanded": isExpanded,
                                            onClick: ()=>setExpandedId(isExpanded ? null : person.id),
                                            children: isExpanded ? "Show Less" : "View More"
                                        }, void 0, false, {
                                            fileName: "[project]/components/NotableAlumniSection.tsx",
                                            lineNumber: 31,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            className: compact ? "btn ghost" : "btn crimson",
                                            href: person.officialUrl,
                                            target: "_blank",
                                            rel: "noreferrer",
                                            children: "Official Profile"
                                        }, void 0, false, {
                                            fileName: "[project]/components/NotableAlumniSection.tsx",
                                            lineNumber: 40,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/NotableAlumniSection.tsx",
                                    lineNumber: 29,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/NotableAlumniSection.tsx",
                            lineNumber: 21,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/NotableAlumniSection.tsx",
                    lineNumber: 16,
                    columnNumber: 13
                }, this)
            }, person.id, false, {
                fileName: "[project]/components/NotableAlumniSection.tsx",
                lineNumber: 15,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/components/NotableAlumniSection.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
}),"[project]/lib/data.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


// Demo data. Replace with database queries (see prisma/schema.prisma).
__turbopack_context__.s([
    "alumni",
    ()=>alumni,
    "announcements",
    ()=>announcements,
    "departments",
    ()=>departments,
    "deptCounts",
    ()=>deptCounts,
    "events",
    ()=>events,
    "notableAlumni",
    ()=>notableAlumni,
    "opportunities",
    ()=>opportunities,
    "stats",
    ()=>stats
]);
const departments = [
    "Computer Science (UIIT)",
    "Law (UILS)",
    "Business Studies (UCBS)",
    "Physics",
    "Chemistry",
    "Mathematics",
    "Commerce",
    "Economics",
    "English",
    "History",
    "Biotechnology",
    "Education"
];
const alumni = [
    {
        id: 1,
        name: "Anjali Sharma",
        dept: "Computer Science (UIIT)",
        degree: "B.Tech CSE",
        year: 2018,
        company: "Google",
        role: "Software Engineer",
        industry: "Technology",
        city: "Bengaluru",
        status: "Employed",
        mentor: true,
        email: "anjali@example.com"
    },
    {
        id: 2,
        name: "Rohan Verma",
        dept: "Computer Science (UIIT)",
        degree: "MCA",
        year: 2016,
        company: "Infosys",
        role: "Technology Lead",
        industry: "Technology",
        city: "Pune",
        status: "Employed",
        mentor: true
    },
    {
        id: 3,
        name: "Pooja Thakur",
        dept: "Law (UILS)",
        degree: "LL.B",
        year: 2015,
        company: "Himachal Pradesh High Court",
        role: "Advocate",
        industry: "Legal",
        city: "Shimla",
        status: "Self-employed",
        mentor: true,
        email: "pooja@example.com"
    },
    {
        id: 4,
        name: "Vikram Negi",
        dept: "Business Studies (UCBS)",
        degree: "MBA",
        year: 2019,
        company: "HDFC Bank",
        role: "Branch Manager",
        industry: "Banking & Finance",
        city: "Chandigarh",
        status: "Employed",
        mentor: false
    },
    {
        id: 5,
        name: "Neha Kapoor",
        dept: "Biotechnology",
        degree: "M.Sc",
        year: 2017,
        company: "Biocon",
        role: "Research Associate",
        industry: "Healthcare & Research",
        city: "Hyderabad",
        status: "Employed",
        mentor: true
    },
    {
        id: 6,
        name: "Aman Chauhan",
        dept: "Computer Science (UIIT)",
        degree: "B.Tech IT",
        year: 2021,
        company: "Hill Tech Labs",
        role: "Founder",
        industry: "Technology",
        city: "Shimla",
        status: "Entrepreneur",
        mentor: true,
        email: "aman@example.com"
    },
    {
        id: 7,
        name: "Kavita Rana",
        dept: "Economics",
        degree: "M.A.",
        year: 2014,
        company: "Reserve Bank of India",
        role: "Assistant Manager",
        industry: "Government",
        city: "Delhi",
        status: "Employed",
        mentor: false
    },
    {
        id: 8,
        name: "Sandeep Kumar",
        dept: "Physics",
        degree: "M.Sc",
        year: 2012,
        company: "ISRO",
        role: "Scientist",
        industry: "Research",
        city: "Ahmedabad",
        status: "Employed",
        mentor: true
    }
];
const opportunities = [
    {
        id: 1,
        type: "Internship",
        title: "Frontend Developer Intern",
        org: "Hill Tech Labs",
        by: "Aman Chauhan (UIIT '21)",
        loc: "Shimla / Remote",
        posted: "2 days ago"
    },
    {
        id: 2,
        type: "Full-time",
        title: "Associate Software Engineer",
        org: "Infosys",
        by: "Rohan Verma (MCA '16)",
        loc: "Pune",
        posted: "5 days ago"
    },
    {
        id: 3,
        type: "Research",
        title: "Research Fellow, Molecular Biology",
        org: "Biocon",
        by: "Neha Kapoor (Biotech '17)",
        loc: "Hyderabad",
        posted: "1 week ago"
    },
    {
        id: 4,
        type: "Referral",
        title: "Management Trainee Referral",
        org: "HDFC Bank",
        by: "Vikram Negi (MBA '19)",
        loc: "Chandigarh",
        posted: "1 week ago"
    },
    {
        id: 5,
        type: "Freelance",
        title: "Legal Research Assistant",
        org: "Chambers of P. Thakur",
        by: "Pooja Thakur (LL.B '15)",
        loc: "Shimla",
        posted: "2 weeks ago"
    }
];
const events = [
    {
        id: 1,
        date: "20 Dec",
        title: "Annual Alumni Meet 2026",
        dept: "University-wide",
        where: "Summer Hill Campus, Shimla"
    },
    {
        id: 2,
        date: "08 Jan",
        title: "Guest Lecture: Careers in Cloud Computing",
        dept: "Computer Science (UIIT)",
        where: "UIIT Seminar Hall"
    },
    {
        id: 3,
        date: "22 Jan",
        title: "Alumni–Student Moot Court Session",
        dept: "Law (UILS)",
        where: "UILS Auditorium"
    },
    {
        id: 4,
        date: "05 Feb",
        title: "Research Collaboration Workshop",
        dept: "Biotechnology",
        where: "Department of Biotechnology"
    }
];
const announcements = [
    {
        id: 1,
        title: "Alumni registration is now open for all batches",
        tag: "University",
        date: "1 Dec 2026"
    },
    {
        id: 2,
        title: "Final-year students: department-wise onboarding begins this month",
        tag: "Placement Cell",
        date: "28 Nov 2026"
    },
    {
        id: 3,
        title: "Alumni Meet 2026: save the date",
        tag: "University",
        date: "25 Nov 2026"
    }
];
const stats = {
    alumni: 12480,
    departments: 38,
    companies: 1650,
    mentors: 940
};
const deptCounts = [
    {
        dept: "Computer Science (UIIT)",
        count: 2140
    },
    {
        dept: "Law (UILS)",
        count: 1820
    },
    {
        dept: "Business Studies (UCBS)",
        count: 1510
    },
    {
        dept: "Commerce",
        count: 1290
    },
    {
        dept: "Biotechnology",
        count: 760
    },
    {
        dept: "Physics",
        count: 640
    }
];
const notableAlumni = [
    {
        id: "NA==",
        name: "Mr. Sukhvinder Singh Sukhu",
        designation: "Chief Minister of Himachal Pradesh",
        description: "Sukhu was a prominent campaigner for the INC in the 2022 assembly elections in the state of Himachal Pradesh. The Himachal Pradesh Congress Committee appointed him Chief Minister on 10 December 2022; he was sworn in the next day, after the INC won the assembly elections.",
        image: "/images/notable/sukhu.jpg",
        officialUrl: "https://alumni.hpushimla.in/Alumni/ALM_NotableAlumni_Details.aspx?ID=NA%3d%3d"
    },
    {
        id: "MTA=",
        name: "Prof. S. P. Bansal",
        designation: "Former Vice Chancellor, Central University of Himachal Pradesh, Dharamshala & Vice Chancellor, Himachal Pradesh University, Shimla",
        description: "It is my pleasure to reach you through our webpage on Himachal Pradesh University web portal www.alumni.hpushimla.in. This association is the association of the Alumni, for Alumni and by Alumni. It offers us a window to connect with a worldwide network of HP Alumni who cherish their memories of time spent here, memories of their class fellows and their teachers who shaped their careers.",
        image: "/images/notable/sp-bansal.jpg",
        officialUrl: "https://alumni.hpushimla.in/Alumni/ALM_NotableAlumni_Details.aspx?ID=MTA%3d"
    },
    {
        id: "NQ==",
        name: "Sh. Anand Sharma",
        designation: "Former Member of Parliament & Union Cabinet Minister",
        description: "Anand Sharma is credited with playing a critical leadership role at the IXth WTO Ministerial Meeting in Bali in December, 2013.",
        image: "/images/notable/anand-sharma.jpg",
        officialUrl: "https://alumni.hpushimla.in/Alumni/ALM_NotableAlumni_Details.aspx?ID=NQ%3d%3d"
    },
    {
        id: "MTE=",
        name: "Prof. Mahavir Singh",
        designation: "Hon'ble Vice Chancellor of Himachal Pradesh University",
        description: "It is my privilege to welcome you to Himachal Pradesh University which has a picturesque campus spreading across an area of over 200 acres. The majestic buildings of the campus are complemented by rhododendron, silver oak, pine and deodar trees offering a salubrious climate and amiable atmosphere for higher studies and research. Himachal Pradesh University, situated at Summer Hill, a suburb of Shimla, is a leading teaching and research institution in the state of Himachal Pradesh.",
        image: "/images/notable/mahavir-singh.jpg",
        officialUrl: "https://alumni.hpushimla.in/Alumni/ALM_NotableAlumni_Details.aspx?ID=MTE%3d"
    }
];
}),"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime;
})];})()

//# sourceMappingURL=_0sw3siyv0dfsf._.js.map