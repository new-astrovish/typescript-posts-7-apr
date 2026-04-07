import type { PostProps } from "../types/PostProps";
import { Post } from "./Post";

export function Posts({posts}: {posts: PostProps[]}) {
    return (
        <div>
            <ul>
                {posts.map(post => {
                    return <Post post={post} />
                })}
            </ul>
        </div>
    )
}