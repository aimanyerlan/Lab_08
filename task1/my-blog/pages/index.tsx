import { GetStaticProps } from "next";
import Link from "next/link";
import { Post } from "@/types";
import { getAllPosts } from "@/lib/api";

interface HomeProps {
  posts: Post[];
}

export default function Home({ posts}: HomeProps) {
  return (
    <main>
      <h1>My Blog</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/posts/${post.id}`}>
            <h2>{post.title}</h2>
            </Link>
            <p>By {post.author} | {post.readTime} min read</p>
            <p>Date: {post.date}</p>
            <p>Tags: {post.tags.join(", ")}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const posts = await getAllPosts();
  return {
    props: {posts},
    revalidate: 60,
  };
};
