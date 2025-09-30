import { Container} from "react-bootstrap"
import Category from "../components/ecommerce/category/Category"

import { Loading } from "../components/feedback/Loading/Loading"
import { GridList } from "../components/common/GridList/GridList"
import { Heading } from "../components/common/Heading "
import useCategories from "../hooks/useCategories"

const Categories = () => {
  const {error,loading , record } = useCategories();
  return (
    <Container className="">
      <Heading title={"Categories"}/>
      <Loading loading={loading} error={error} type="category">
        <GridList record={record}  emptymessage="there are no categories" renderfn={(el)=><Category {...el} /> }>
        </GridList>
      </Loading>
    </Container>
  )
}
export default Categories ; 