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
    <Col key={el.id} xs={6} md={3} className="d-flex justify-content-center mb-5 mt-2">
        {renderfn(el)}
    </Col>
  ):<LottiHandler type="empty" message={emptymessage}/>

return (
    <Row > {listData} </Row>
)
}
