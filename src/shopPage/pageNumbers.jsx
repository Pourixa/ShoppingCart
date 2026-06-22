import { ArrowLeft , ArrowRight } from "lucide-react"

function PageNumber({pageNumber,setPage})
{
    return <div id="pageNumber">
        {pageNumber > 1 && <><p>{pageNumber-1}</p>
        <ArrowLeft/></>}
        <p>{pageNumber}</p>
        <ArrowRight/>
        <p>{pageNumber+1}</p>
    </div>
}

export {PageNumber}