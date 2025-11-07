import { useState } from "react";

function useError(){
    const [error, setError] = useState(null)

    function setNewError(errorMessage){
        setError(errorMessage)
    }

    return [error, setNewError]
}

export default useError