interface AboutProps {
    generatedAt: string;
}

export default function About({generatedAt}: AboutProps) {
    return (
        <main>
        <h1>About Page (SSG)</h1>
        <p>
            This page is generated at build time
        </p>
        <p>Generated at: {generatedAt}</p>
        </main>
    );
}

export async function getStaticProps() {
    return {
        props: {
            generatedAt: new Date().toISOString(),
        },
    };
}