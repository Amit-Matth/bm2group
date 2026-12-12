import { NextResponse } from "next/server";
import { getDatabase } from "../../../lib/mongodb";

const DEFAULT_VENTURES = [
  {
    id: "bm2-sipware",
    num: "01",
    name: "BM2 Sipware",
    status: "Coming Soon",
    category: "UPCOMING VENTURE",
    description: "Something new is taking shape. Full details will be revealed at launch.",
    highlights: ["Coming Soon", "In Development", "Private Preview"],
    href: "/ventures/bm2-sipware",
    color: "#0284c7",
    logoImg: "/SIPWARE.png",
    align: "left",
    btn1: "View Venture →",
    btn2: "Join Waitlist",
    createdAt: new Date().toISOString(),
  },
  {
    id: "bm2-levelup",
    num: "02",
    name: "BM2 LevelUp",
    status: "Upcoming Launch",
    category: "UPCOMING PLATFORM",
    description: "A platform for learning, practical resources, and courses to help you grow.",
    highlights: ["In Development", "Early Access Soon", "For Creators"],
    href: "/ventures/bm2-levelup",
    color: "#f59e0b",
    logoImg: "/LevelUp.jpg",
    align: "right",
    btn1: "View Venture →",
    btn2: "Get Notified",
    createdAt: new Date().toISOString(),
  },
  {
    id: "bm2-innovation",
    num: "03",
    name: "BM2 Innovation",
    status: "Upcoming Launch",
    category: "PROJECT STUDIO",
    description: "An in-house studio exploring new ideas, tools, and digital products.",
    highlights: ["In-House", "Experimental", "New Projects"],
    href: "/ventures/bm2-innovation",
    color: "#22d3ee",
    logoImg: "/INNOVATION.png",
    align: "left",
    btn1: "View Venture →",
    btn2: "Explore Lab",
    createdAt: new Date().toISOString(),
  },
];

export async function GET() {
  try {
    const db = await getDatabase();
    if (!db) {
      return NextResponse.json({ error: "Database not configured" }, { status: 503 });
    }

    const venturesCollection = db.collection("ventures");
    const ventures = await venturesCollection.find({}).sort({ createdAt: 1 }).toArray();

    if (ventures.length === 0) {
      // Auto-seed if empty
      const result = await venturesCollection.insertMany(DEFAULT_VENTURES);
      const seeded = DEFAULT_VENTURES.map((v, i) => ({ ...v, _id: result.insertedIds[i] }));
      return NextResponse.json({ ventures: seeded });
    }

    const formatted = ventures.map(item => ({
      id: item._id.toString(),
      num: item.num,
      name: item.name,
      status: item.status,
      category: item.category,
      description: item.description,
      highlights: item.highlights || [],
      href: item.href,
      color: item.color,
      logoImg: item.logoImg,
      align: item.align,
      btn1: item.btn1,
      btn2: item.btn2,
      createdAt: item.createdAt,
    }));

    return NextResponse.json({ ventures: formatted });
  } catch (error) {
    console.error("GET /api/ventures error:", error);
    return NextResponse.json({ error: "Failed to fetch ventures" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { num, name, status, category, description, highlights, href, color, logoImg, align, btn1, btn2, reset } = body;

    // If reset=true, clear collection and reseed with DEFAULT_VENTURES
    if (reset === true) {
      const db = await getDatabase();
      if (!db) {
        return NextResponse.json({ error: "Database not configured" }, { status: 503 });
      }
      await db.collection("ventures").deleteMany({});
      const docs = DEFAULT_VENTURES.map(item => ({
        ...item,
        createdAt: new Date().toISOString(),
      }));
      await db.collection("ventures").insertMany(docs);
      return NextResponse.json({ success: true, message: "Ventures collection reseeded with defaults" });
    }

    if (!num || !name || !status || !category || !description || !href || !color || !logoImg || !align || !btn1 || !btn2) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    const newEntry = {
      num,
      name,
      status,
      category,
      description,
      highlights: highlights || [],
      href,
      color,
      logoImg,
      align,
      btn1,
      btn2,
      createdAt: new Date().toISOString(),
    };

    const db = await getDatabase();
    if (!db) {
      return NextResponse.json({ error: "Database not configured" }, { status: 503 });
    }

    const result = await db.collection("ventures").insertOne(newEntry);
    newEntry.id = result.insertedId.toString();

    return NextResponse.json({ success: true, entry: newEntry });
  } catch (error) {
    console.error("POST /api/ventures error:", error);
    return NextResponse.json({ error: "Failed to create venture entry" }, { status: 500 });
  }
}