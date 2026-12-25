import { Helmet } from 'react-helmet-async';

const DynamicTitle = ({ title }) => {
    return (
        <Helmet>
            <title>{`Embism - ${title}`}</title>
        </Helmet>
    );
};

export default DynamicTitle;