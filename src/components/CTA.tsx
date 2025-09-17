import classNames from "classnames";


interface CTAProps {
    title: string;
    children?: React.ReactNode; 
    color?: string; 

}
const CTA = ({title,children ,color}:CTAProps)=> {
    return (
         <button className={classNames("flex rounded-full py-1 px-5 text-primary-100 text-2xl gap-3 justify-around items-center",color)} >
             {children}
            {title}
        </button>
    )
}

export default CTA;