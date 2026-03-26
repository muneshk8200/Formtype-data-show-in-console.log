import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import "bootstrap/dist/css/bootstrap.css"
const App = () => {
  const schema = yup
  .object()
  .shape({
    name: yup.string().required(),
    email: yup.string().required(),
    phone: yup.string().required().min(10).max(10),
    newPassword: yup.string().required().min(3).max(12),
    confirmPassword: yup.string().required().min(3).max(12),
  })
  const { register, handleSubmit,formState:{errors},reset } = useForm({
    resolver: yupResolver(schema),
  });
  const submit=(data)=>{
    console.log(data,"show all type data............");
    reset()
    
  }

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-4"></div>
          <div className="col-sm-4">
            <h1 className='text-center'><span className='text-danger'>Registration</span>#<span  className='text-danger'>Form</span></h1>
            <form onSubmit={handleSubmit(submit)}>
              <input {...register ('name')} type="text" className='form-control mb-3' placeholder='Enter Your name' />
              {errors.name && <p className='text-danger mb-3'>{errors.name.message}</p>}
              <input {...register ('email')}  type="email" className='form-control mb-3' placeholder='Enter Your email' />
               {errors.email && <p classeName='text-danger mb-3'>{errors.email.message}</p>}
              <input {...register ('phone')} type="string" className='form-control mb-3' placeholder='Enter Your phone' />
               {errors.phone && <p className='text-danger mb-3'>{errors.phone.message}</p>}
              <input {...register ('newPassword')} type="password" className='form-control mb-3' placeholder='Enter new password' />
               {errors.newPassword && <p className='text-danger mb-3'>{errors.newPassword.message}</p>}
              <input {...register ('confirmPassword')} type="confirmPassword" className='form-control mb-3' placeholder='Enter confirm password' />
               {errors.confirmPassword && <p className='text-danger mb-3'>{errors.confirmPassword.message}</p>}
              <input type="submit" className='form-control mb-3 btn btn-danger'  />
            </form>
          </div>
          <div className="col-sm-4"></div>
      </div>
      </div>
      
    </>
  )
}

export default App
