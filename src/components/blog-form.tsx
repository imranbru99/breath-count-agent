import { savePost } from "@/server/admin-actions";

export function BlogForm({
  post,
}: {
  post?: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    authorName: string;
    published: boolean;
  };
}) {
  return (
    <form action={savePost} className="stack">
      {post?.id ? <input type="hidden" name="id" value={post.id} /> : null}
      <label className="field">
        Title
        <input name="title" required minLength={4} maxLength={140} defaultValue={post?.title ?? ""} />
      </label>
      <label className="field">
        Slug
        <input name="slug" defaultValue={post?.slug ?? ""} />
      </label>
      <label className="field">
        Author
        <input name="authorName" required minLength={2} maxLength={80} defaultValue={post?.authorName ?? ""} />
      </label>
      <label className="field">
        Excerpt
        <textarea name="excerpt" required minLength={12} maxLength={240} defaultValue={post?.excerpt ?? ""} />
      </label>
      <label className="field">
        Content
        <textarea name="content" required minLength={40} defaultValue={post?.content ?? ""} style={{ minHeight: "16rem" }} />
      </label>
      <label className="check">
        <span>
          <input type="checkbox" name="published" value="yes" defaultChecked={post?.published ?? false} />
          Published
        </span>
      </label>
      <button className="btn" type="submit">Save post</button>
    </form>
  );
}
