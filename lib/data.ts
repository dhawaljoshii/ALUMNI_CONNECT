// Demo data. Replace with database queries (see prisma/schema.prisma).
export const departments = [
  "Computer Science (UIIT)", "Law (UILS)", "Business Studies (UCBS)", "Physics", "Chemistry",
  "Mathematics", "Commerce", "Economics", "English", "History", "Biotechnology", "Education",
];

export type Alumnus = {
  id: number; name: string; dept: string; degree: string; year: number; company: string;
  role: string; industry: string; city: string; status: string; mentor: boolean; email?: string;
};

export const alumni: Alumnus[] = [
  { id: 1, name: "Anjali Sharma", dept: "Computer Science (UIIT)", degree: "B.Tech CSE", year: 2018, company: "Google", role: "Software Engineer", industry: "Technology", city: "Bengaluru", status: "Employed", mentor: true, email: "anjali@example.com" },
  { id: 2, name: "Rohan Verma", dept: "Computer Science (UIIT)", degree: "MCA", year: 2016, company: "Infosys", role: "Technology Lead", industry: "Technology", city: "Pune", status: "Employed", mentor: true },
  { id: 3, name: "Pooja Thakur", dept: "Law (UILS)", degree: "LL.B", year: 2015, company: "Himachal Pradesh High Court", role: "Advocate", industry: "Legal", city: "Shimla", status: "Self-employed", mentor: true, email: "pooja@example.com" },
  { id: 4, name: "Vikram Negi", dept: "Business Studies (UCBS)", degree: "MBA", year: 2019, company: "HDFC Bank", role: "Branch Manager", industry: "Banking & Finance", city: "Chandigarh", status: "Employed", mentor: false },
  { id: 5, name: "Neha Kapoor", dept: "Biotechnology", degree: "M.Sc", year: 2017, company: "Biocon", role: "Research Associate", industry: "Healthcare & Research", city: "Hyderabad", status: "Employed", mentor: true },
  { id: 6, name: "Aman Chauhan", dept: "Computer Science (UIIT)", degree: "B.Tech IT", year: 2021, company: "Hill Tech Labs", role: "Founder", industry: "Technology", city: "Shimla", status: "Entrepreneur", mentor: true, email: "aman@example.com" },
  { id: 7, name: "Kavita Rana", dept: "Economics", degree: "M.A.", year: 2014, company: "Reserve Bank of India", role: "Assistant Manager", industry: "Government", city: "Delhi", status: "Employed", mentor: false },
  { id: 8, name: "Sandeep Kumar", dept: "Physics", degree: "M.Sc", year: 2012, company: "ISRO", role: "Scientist", industry: "Research", city: "Ahmedabad", status: "Employed", mentor: true },
];

export const opportunities = [
  { id: 1, type: "Internship", title: "Frontend Developer Intern", org: "Hill Tech Labs", by: "Aman Chauhan (UIIT '21)", loc: "Shimla / Remote", posted: "2 days ago" },
  { id: 2, type: "Full-time", title: "Associate Software Engineer", org: "Infosys", by: "Rohan Verma (MCA '16)", loc: "Pune", posted: "5 days ago" },
  { id: 3, type: "Research", title: "Research Fellow, Molecular Biology", org: "Biocon", by: "Neha Kapoor (Biotech '17)", loc: "Hyderabad", posted: "1 week ago" },
  { id: 4, type: "Referral", title: "Management Trainee Referral", org: "HDFC Bank", by: "Vikram Negi (MBA '19)", loc: "Chandigarh", posted: "1 week ago" },
  { id: 5, type: "Freelance", title: "Legal Research Assistant", org: "Chambers of P. Thakur", by: "Pooja Thakur (LL.B '15)", loc: "Shimla", posted: "2 weeks ago" },
];

export const events = [
  { id: 1, date: "20 Dec", title: "Annual Alumni Meet 2026", dept: "University-wide", where: "Summer Hill Campus, Shimla" },
  { id: 2, date: "08 Jan", title: "Guest Lecture: Careers in Cloud Computing", dept: "Computer Science (UIIT)", where: "UIIT Seminar Hall" },
  { id: 3, date: "22 Jan", title: "Alumni–Student Moot Court Session", dept: "Law (UILS)", where: "UILS Auditorium" },
  { id: 4, date: "05 Feb", title: "Research Collaboration Workshop", dept: "Biotechnology", where: "Department of Biotechnology" },
];

export const announcements = [
  { id: 1, title: "Alumni registration is now open for all batches", tag: "University", date: "1 Dec 2026" },
  { id: 2, title: "Final-year students: department-wise onboarding begins this month", tag: "Placement Cell", date: "28 Nov 2026" },
  { id: 3, title: "Alumni Meet 2026: save the date", tag: "University", date: "25 Nov 2026" },
];

export const stats = { alumni: 12480, departments: 38, companies: 1650, mentors: 940 };

export const deptCounts = [
  { dept: "Computer Science (UIIT)", count: 2140 }, { dept: "Law (UILS)", count: 1820 },
  { dept: "Business Studies (UCBS)", count: 1510 }, { dept: "Commerce", count: 1290 },
  { dept: "Biotechnology", count: 760 }, { dept: "Physics", count: 640 },
];

export type NotableAlumnus = {
  id: string;
  name: string;
  designation: string;
  description: string;
  image: string;
  officialUrl: string;
};

// Notable Alumni as listed on https://alumni.hpushimla.in/Alumni/ALM_NotableAlumni_Lists.aspx
export const notableAlumni: NotableAlumnus[] = [
  {
    id: "NA==",
    name: "Mr. Sukhvinder Singh Sukhu",
    designation: "Chief Minister of Himachal Pradesh",
    description:
      "Sukhu was a prominent campaigner for the INC in the 2022 assembly elections in the state of Himachal Pradesh. The Himachal Pradesh Congress Committee appointed him Chief Minister on 10 December 2022; he was sworn in the next day, after the INC won the assembly elections.",
    image: "/images/notable/sukhu.jpg",
    officialUrl: "https://alumni.hpushimla.in/Alumni/ALM_NotableAlumni_Details.aspx?ID=NA%3d%3d",
  },
  {
    id: "MTA=",
    name: "Prof. S. P. Bansal",
    designation:
      "Former Vice Chancellor, Central University of Himachal Pradesh, Dharamshala & Vice Chancellor, Himachal Pradesh University, Shimla",
    description:
      "It is my pleasure to reach you through our webpage on Himachal Pradesh University web portal www.alumni.hpushimla.in. This association is the association of the Alumni, for Alumni and by Alumni. It offers us a window to connect with a worldwide network of HP Alumni who cherish their memories of time spent here, memories of their class fellows and their teachers who shaped their careers.",
    image: "/images/notable/sp-bansal.jpg",
    officialUrl: "https://alumni.hpushimla.in/Alumni/ALM_NotableAlumni_Details.aspx?ID=MTA%3d",
  },
  {
    id: "NQ==",
    name: "Sh. Anand Sharma",
    designation: "Former Member of Parliament & Union Cabinet Minister",
    description:
      "Anand Sharma is credited with playing a critical leadership role at the IXth WTO Ministerial Meeting in Bali in December, 2013.",
    image: "/images/notable/anand-sharma.jpg",
    officialUrl: "https://alumni.hpushimla.in/Alumni/ALM_NotableAlumni_Details.aspx?ID=NQ%3d%3d",
  },
  {
    id: "MTE=",
    name: "Prof. Mahavir Singh",
    designation: "Hon'ble Vice Chancellor of Himachal Pradesh University",
    description:
      "It is my privilege to welcome you to Himachal Pradesh University which has a picturesque campus spreading across an area of over 200 acres. The majestic buildings of the campus are complemented by rhododendron, silver oak, pine and deodar trees offering a salubrious climate and amiable atmosphere for higher studies and research. Himachal Pradesh University, situated at Summer Hill, a suburb of Shimla, is a leading teaching and research institution in the state of Himachal Pradesh.",
    image: "/images/notable/mahavir-singh.jpg",
    officialUrl: "https://alumni.hpushimla.in/Alumni/ALM_NotableAlumni_Details.aspx?ID=MTE%3d",
  },
];
