import ChatPanel from "@/components/ChatPanel";
import ReleasePreview from "@/components/ReleasePreview";

export default function Page() {
  return (
    <main className="h-screen w-screen">
      <div className="h-full grid grid-cols-1 md:grid-cols-2">
        {/* Left: Chat */}
        <section className="h-full border-r border-neutral-200 bg-white">
          <ChatPanel />
        </section>

        {/* Right: Preview */}
        <section className="h-full bg-neutral-50">
          <ReleasePreview />
        </section>
      </div>
    </main>
  );
}
