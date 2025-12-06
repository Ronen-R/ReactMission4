import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { FaHeart } from "react-icons/fa";

export default function Form3() {
    const { register, handleSubmit, formState: { errors }, getValues } = useForm()

    const onSub = (bodyData) => {
        delete bodyData.phone2
        console.log(bodyData)
        toast.success("Form sent successfully")
    }

    return (
        <div className='container'>
            <h2>Phone and Cake</h2>
            <form onSubmit={handleSubmit(onSub)} className='col-md-6'>

                {/* Name */}
                <label>Name:</label>
                <input
                    {...register("user", {
                        required: true,
                        minLength: 2,
                        pattern: /^[A-Za-z]+$/
                    })}
                    type="text"
                    className='form-control'
                />
                {errors.user && <div className='text-danger'>* Enter valid name (English letters, min 2)</div>}

                {/* Phone 1 */}
                <label>
                    Phone 1: <span className='ms-2'>Israeli phone PLEASE! <FaHeart
 color="blue" /></span>
                </label>

                <input
                    {...register("phone", {
                        required: true,
                        minLength: 9,
                        pattern: /^[0-9\-.,]+$/
                    })}
                    type="tel"
                    className='form-control'
                />
                {errors.phone && <div className='text-danger'>* Enter valid phone (min 9 digits)</div>}

                {/* Phone 2 */}
                <label>Phone again:</label>
                <input
                    {...register("phone2", {
                        required: true,
                        validate: (value) => value === getValues("phone")
                    })}
                    type="tel"
                    className='form-control'
                />
                {errors.phone2 && <div className='text-danger'>* Phone numbers do not match</div>}

                {/* Email */}
                <label>Email:</label>
                <input
                    {...register("email", {
                        required: true,
                        pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i
                    })}
                    type="email"
                    className='form-control'
                />
                {errors.email && <div className='text-danger'>* Enter valid email</div>}

                {/* Select box */}
                <label>Choose cake:</label>
                <select
                    {...register("cake", {
                        required: true,
                        validate: (value) => value !== ""
                    })}
                    className='form-select'
                >
                    <option value="">Choose a cake</option>
                    <option value="chocolate">Chocolate Cake</option>
                    <option value="vanilla">Vanilla Cake</option>
                    <option value="cheesecake">Cheesecake</option>
                </select>
                {errors.cake && <div className='text-danger'>* You must choose a cake</div>}

                <button className='btn btn-dark mt-3'>Send</button>
            </form>
        </div>
    )
}
