import type { GetStaticPaths, GetStaticProps } from 'next';
import NotFound from '../404';

export const getStaticPaths: GetStaticPaths = () => ({
    paths: [],
    fallback: false,
});

// Draft source is archived outside the application import graph.
export const getStaticProps: GetStaticProps = () => ({ notFound: true });

export default NotFound;
