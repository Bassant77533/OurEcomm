import type { ICategoryType } from "../../../store/types/categoryType";
import styles from "./styles.module.css";
const { categorycard, categoryimage, categorytitle, overlay } = styles;

import { Link } from "react-router-dom";

const Category = ({ title, img, prefix }: ICategoryType) => {
  return (
    <Link to={`products/${prefix}`} className="text-decoration-none">
      <div className={categorycard}>
        <img
          className={categoryimage}
          src={img}
          alt={title}
        />
        <div className={overlay}></div>
        <h4 className={categorytitle}>{title}</h4>
      </div>
    </Link>
  );
};

export default Category;
