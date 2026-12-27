import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

type ReorderItem = {
  id: string;
  position: number;
};

function isReorderItem(value: unknown): value is ReorderItem {
  if (!value || typeof value !== "object") return false;

  const item = value as { id?: unknown; position?: unknown };
  return (
    typeof item.id === "string" &&
    item.id.length > 0 &&
    typeof item.position === "number" &&
    Number.isInteger(item.position) &&
    item.position >= 0
  );
}

export async function PATCH(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const updates =
    body && typeof body === "object"
      ? (body as { updates?: unknown }).updates
      : undefined;

  if (!Array.isArray(updates) || !updates.every(isReorderItem)) {
    return NextResponse.json(
      { error: "Formato de datos inválido" },
      { status: 400 }
    );
  }

  const results = await Promise.all(
    updates.map((item) =>
      supabase
        .from("tasks")
        .update({ position: item.position })
        .eq("id", item.id)
        .eq("user_id", user.id)
    )
  );

  const failed = results.find((result) => result.error);

  if (failed?.error) {
    return NextResponse.json({ error: failed.error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
