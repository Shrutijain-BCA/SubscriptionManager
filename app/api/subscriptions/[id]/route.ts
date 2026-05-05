import { prisma } from "@/lib/prisma";

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    if (!id) {
      return new Response("ID is required", { status: 400 });
    }

    await prisma.subscription.delete({
      where: { id }
    });

    return new Response("Deleted", { status: 200 });

  } catch (error) {
    console.error("Error deleting subscription:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
