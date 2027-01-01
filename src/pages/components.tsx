import type { GetStaticProps } from 'next';
import NotFound from './404';

// Exclude the unfinished workspace from generated pages and page data, not just navigation.
export const getStaticProps: GetStaticProps = () => ({ notFound: true });

export default NotFound;
