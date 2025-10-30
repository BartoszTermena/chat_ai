import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

const prisma = new PrismaClient();
const SECRET = process.env.JWT_SECRET!;

export async function GET(req: Request) {
  try {
    const token = req.headers.get("cookie")?.split("token=")[1]?.split(";")[0];
    if (!token) return NextResponse.json({ success: false }, { status: 401 });

    const decoded: any = jwt.verify(token, SECRET);

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { email: true, username: true, profilePicture: true },
    });

    return NextResponse.json({ success: true, user });
  } catch {
    return NextResponse.json({ success: false }, { status: 401 });
  }
}

export async function PUT(req: Request) {
  try {
    const token = req.headers.get("cookie")?.split("token=")[1]?.split(";")[0];
    if (!token) return NextResponse.json({ success: false }, { status: 401 });

    const decoded: any = jwt.verify(token, SECRET);
    const formData = await req.formData();
    const username = formData.get("username") as string;
    const file = formData.get("profilePicture") as File | null;

    let profilePicturePath: string | null = null;

    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadDir = path.join(process.cwd(), "public/uploads");
      await mkdir(uploadDir, { recursive: true });

      const filename = `${Date.now()}-${file.name}`;
      const filePath = path.join(uploadDir, filename);
      await writeFile(filePath, buffer);

      profilePicturePath = `/uploads/${filename}`;
    }

    const updatedUser = await prisma.user.update({
      where: { id: decoded.id },
      data: {
        username,
        ...(profilePicturePath ? { profilePicture: profilePicturePath } : {}),
      },
      select: { email: true, username: true, profilePicture: true },
    });

    return NextResponse.json({ success: true, user: updatedUser });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, message: "Edit error" },
      { status: 500 }
    );
  }
}
