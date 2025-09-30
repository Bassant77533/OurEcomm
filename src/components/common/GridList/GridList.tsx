import { Col, Row } from "react-bootstrap"
import LottiHandler from "../../feedback/LottiHandler";


type TGridListProps<T > = {
    record : T[] ; 
    renderfn : (record :T )=>  React.ReactNode ; 
    emptymessage ?: string ; 
} 
type hasId = {id?:number };


export const GridList = <T extends hasId>(  {record , renderfn , emptymessage } : TGridListProps<T>) => {
const listData =  record.length > 0  ? 
    record.map((el) => 
    <Col key={el.id} xs={2} md={4} className="d-flex justify-content-center py-5  ">
        {renderfn(el)}
    </Col>
  ):<LottiHandler type="empty" message={emptymessage}/>

return (
    <Row  className=" justify-content-center"> {listData} </Row>
)
}
