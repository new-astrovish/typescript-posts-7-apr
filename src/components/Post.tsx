import type { PostProps } from "../types/PostProps";

export function Post({post}: {post: PostProps}) {
    return (
        <div>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
        </div>
    )
}