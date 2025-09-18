import type { ICategoryType } from "../../../store/types/categoryType";
import styles from "./styles.module.css";
const { category, categoryImg, categoryTitle } = styles;

import { Link } from "react-router-dom";

const Category = ( {title , img , prefix} :ICategoryType) => {
  return (
   <Link to={`products/${prefix}`}>
    <div className={category}>
      <div className={categoryImg}>
        <img
          src={img}
          alt=""
        />
      </div>
      <h4 className={categoryTitle}>
        {title}
      </h4>
    </div>
   </Link>
  );
};

export default Category;