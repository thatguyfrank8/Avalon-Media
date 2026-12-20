import { Link, createFileRoute } from "@tanstack/react-router";
import { AgencyShell, PageHeader, usePageMeta } from "@/components/agency-shell";
import { posts } from "@/lib/agency-content";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog | AVALON MEDIA" },
      { name: "description", content: "How-tos for business owners who hate boring ads." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  usePageMeta("Blog | AVALON MEDIA", "How-tos for business owners who hate boring ads.");
  return (
    <AgencyShell>
      <PageHeader
        title="How-Tos for Business Owners Who Hate Boring Ads"
        subhead="Short reads. No fluff. A few opinions you might not like."
      />
      <section className="agency-section">
        <div className="agency-container">
          {posts.length === 0 ? (
            <div className="agency-empty-state">
              <p>Our first posts are on the way.</p>
              <Link to="/contact" className="agency-button">
                Talk to AVALON MEDIA
              </Link>
            </div>
          ) : (
            <div className="agency-detail-grid">
              {posts.map((post) => (
                <article key={post.slug}>
                  <span>
                    {post.category} · {post.date}
                  </span>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </AgencyShell>
  );
}
