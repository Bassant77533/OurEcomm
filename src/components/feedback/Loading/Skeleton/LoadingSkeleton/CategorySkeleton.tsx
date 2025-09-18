import ContentLoader from "react-content-loader";
import { Row, Col } from "react-bootstrap";

const CategorySkeleton = () => {
  const renderSkeletons = Array(4)
    .fill(0)
    .map((_, idx) => (
      <Col key={idx} sx={3} className="d-flex justify-content-center mb-5 mt-2">
        <ContentLoader 
    speed={2}
    width={180}
    height={180}
    viewBox="0 0 180 180"
    backgroundColor="#f3f3f3"
    foregroundColor="#fcfcfc"
    
  >
    <rect x="19" y="156" rx="3" ry="3" width="140" height="6" /> 
    <circle cx="82" cy="81" r="58" />
  </ContentLoader>
      </Col>
    ));
  return <Row>{renderSkeletons}</Row>;
};

export default CategorySkeleton;