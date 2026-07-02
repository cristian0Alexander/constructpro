import { FaSearch } from "react-icons/fa";
import styles from "./SearchBar.module.css";

function SearchBar({
    value,
    onChange,
    placeholder="Buscar..."
}){

    return(

        <div className={styles.search}>

            <FaSearch/>

            <input

                value={value}

                onChange={onChange}

                placeholder={placeholder}

            />

        </div>

    )

}

export default SearchBar;