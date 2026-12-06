import { NextRequest } from "next/server";
import { callApiGet, callApiPost } from "@/lib/callApi";

export async function GET(request: NextRequest) {
  return callApiGet(request, "/libelles");
}
export async function POST(request: NextRequest) {
  const requiredFields = ["name"];
  return callApiPost(request, "/libelles", requiredFields);
}
