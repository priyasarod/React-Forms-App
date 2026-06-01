import {useForm} from 'react-hook-form';
const RegistrationForm = () => {

    const {
        register,
        handleSubmit,
        formState:{errors},
    }=useForm() 

    const onSubmit = (formdata) =>
    {
        alert(`Registration done successfully by the user : ${formdata.email}`);
    }

    return(
        <>

            <div style={{maxWidth:'400px',margin:"40px auto"}}>
                <h2>Registration Form</h2>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div style={{marginBottom:"10px"}}>
                        Name : <input 
                        {...register("name",{required:"Name is required"})}
                        placeholder='Enter you name'/>
                        <p style={{color:"red"}}>{errors.name?.message}</p>
                    </div>
                    <div style={{marginBottom:"10px"}}>
                        Email : <input
                        {...register("email",{required:"Email is required",
                            pattern:{value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,message:"Invalid email"}
                        })}
                        placeholder='Enter your email'/>
                        <p style={{color:'red'}}>{errors.email?.message}</p>
                    </div>
                    <button type='submit'>Register</button>
                </form>
            </div>
        
        </>
    )
    
}
export default RegistrationForm;