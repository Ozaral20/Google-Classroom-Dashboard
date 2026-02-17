type ButtonProps={
    label:string;
    disabled?:boolean;
    onClick:()=>void;
}
function Button(p:ButtonProps){
    return(<>
    <button disabled={p.disabled}
    onClick={p.onClick}
    >a
        {p.label}
        </button>
    
    </>)
}
export default Button;