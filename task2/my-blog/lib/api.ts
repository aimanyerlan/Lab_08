import { Post, Author } from "@/types";

const authors: Author[] = [
    {
        id: "1", name: "John Doe", bio: "Tech writer", avatar: "/avatars/john.jpg"
    },
    {
        id: "2", name: "Jane Smith", bio: "React expert", avatar: "/avatars/jane.jpg"
    },
];

const posts: Post[] = [
    {
        id: "1",
        title: "Getting started with Next.js",
        content: "Next.js is a React framework that enables server-side rendering...",
        author: "1",
        date: "2026-03-01",
        tags: ["next.js", "react"],
        readTime: 5,
    },
    {
        id: "2",
        title: "Understanding React Hooks",
        content: "React Hooks allow you to use state and lifecycle features in functional components. The most commonly used hooks include useState, useEffect, and useContext.",
        author: "2",
        date: "2026-03-02",
        tags: ["react", "hooks"],
        readTime: 6,
    },
    {
        id: "3",
        title: "Introduction to TypeScript",
        content: "TypeScript is a strongly typed superset of JavaScript that improves code reliability and developer productivity through static typing.",
        author: "1",
        date: "2026-03-03",
        tags: ["typescript", "javascript"],
        readTime: 4,
    },
    {
        id: "4",
        title: "Building REST APIs with Node.js",
        content: "Node.js makes it possible to build scalable backend services using JavaScript. Frameworks like Express simplify routing, middleware, and API design.",
        author: "2",
        date: "2026-03-04",
        tags: ["node.js", "backend", "api"],
        readTime: 7,
    },
    {
        id: "5",
        title: "State Management with Redux",
        content: "Redux is a predictable state container for JavaScript applications. It helps manage application state in large React projects.",
        author: "1",
        date: "2026-03-05",
        tags: ["redux", "react", "state-management"],
        readTime: 6,
    },
    {
        id: "6",
        title: "Styling React Apps with Tailwind CSS",
        content: "Tailwind CSS is a utility-first CSS framework that enables rapid UI development by composing small utility classes directly in your markup.",
        author: "2",
        date: "2026-03-06",
        tags: ["tailwind", "css", "react"],
        readTime: 4,
    },
    {
        id: "7",
        title: "Server-Side Rendering vs Static Generation",
        content: "Modern frameworks like Next.js support both server-side rendering (SSR) and static site generation (SSG). Understanding the differences helps optimize performance and SEO.",
        author: "1",
        date: "2026-03-07",
        tags: ["next.js", "ssr", "ssg"],
        readTime: 5,
    },
    {
        id: "8",
        title: "Working with REST APIs in React",
        content: "Fetching data from APIs in React can be done using fetch or libraries like Axios. Managing loading and error states is essential for good UX.",
        author: "2",
        date: "2026-03-08",
        tags: ["react", "api", "axios"],
        readTime: 5,
    },
    {
        id: "9",
        title: "Deploying Applications with Docker",
        content: "Docker allows developers to package applications and their dependencies into containers, ensuring consistency across development and production environments.",
        author: "2",
        date: "2026-03-09",
        tags: ["docker", "devops"],
        readTime: 7,
    },
    {
        id: "10",
        title: "Introduction to Database Indexing",
        content: "Database indexing improves query performance by creating data structures that allow faster lookup of records.",
        author: "1",
        date: "2026-03-10",
        tags: ["database", "performance"],
        readTime: 6,
    },
];

export async function getAllPosts(): Promise<Post[]> {
    return posts;
}

export async function getPostById(id: string): Promise<Post | undefined> {
    return posts.find(p=> p.id === id);
}

export async function getAuthorById(id: string): Promise<Author | undefined> {
    return authors.find(a => a.id === id);
}

export interface User {
    id: string;
    name: string;
    email: string;
    avatar: string;
    role: "admin" | "user";
}

export interface Notification {
    id: string;
    type: "info" | "warning" | "success";
    message: string;
    read: boolean;
    createdAt: string;
}

export function getCurrentUser(): User {
    return {
        id: "user-123",
        name: "Demo User",
        email: "demo@example.com",
        avatar: "/avatar/demo.jpg",
        role: "user",
    };
}

export async function getUserNotifications(userId: string):
    Promise<Notification[]> {
        await new Promise(resolve => setTimeout(resolve, 100));
        return [
            { id: "1", type: "info", message: "Welcome to the dashboard", read: false, createdAt: "2026-03-01"},
            { id: "2", type: "success", message: "Your profile was updated", read: true, createdAt: "2026-03-01",}
        ];
    }

export async function getUserAnalytics(userId: string) {
    await new Promise(resolve => setTimeout(resolve, 100));
    return {
        pageViews: Math.floor(Math.random() * 10000),
        sessions: Math.floor(Math.random() * 10000),
        bounceRate: Math.random() * 100,
    };
}