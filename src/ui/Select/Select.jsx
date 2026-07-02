import styles from "./Select.module.css";

function Select({
label,
options=[],
value,
onChange
}){

return(

<div className={styles.container}>

<label>{label}</label>

<select
value={value}
onChange={onChange}
>

{options.map(option=>(

<option
key={option.value}
value={option.value}
>

{option.label}

</option>

))}

</select>

</div>

)

}

export default Select;