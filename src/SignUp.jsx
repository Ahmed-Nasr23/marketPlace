import { useState } from 'react';
import * as Yup from 'yup';
import "./Login&SignUp.css"

const SignUpSchema = Yup.object().shape({
  userName: Yup.string()
    .required('UserName is required'),
  email: Yup.string()
    .email('Email is required')
    .required('Email is required'),
  password: Yup.string()
    .min(8, 'password must be at least 8 charachters')
    .required('password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'It must match the password') 
    .required('cinfirm the password'),
});

function SignUp(){
    const [values, setValues] = useState({
        userName: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues({
            ...values,
            [name]: value,
        });
        if (errors[name]) {
             setErrors({
                ...errors,
                [name]: '',
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            await SignUpSchema.validate(values, { abortEarly: false });

            setErrors({}); 
            console.log('SignUp Data:', values);
            alert(`تم إنشاء حساب بنجاح لـ: ${values.userName}`);


        } catch (validationErrors) {
            const newErrors = {};
            validationErrors.inner.forEach(error => {
                newErrors[error.path] = error.message;
            });
            setErrors(newErrors);
        }
    };


    return(
        <>
            <form onSubmit={handleSubmit}>
                <div className='log'>
                  <h1>signUp page</h1>
                    
                    <input 
                        type="text" 
                        name="userName"
                        placeholder='UserName'
                        value={values.userName}
                        onChange={handleChange}
                    />
                    {errors.userName && <div className="error-message">{errors.userName}</div>}

                    <input 
                        type="email" 
                        name="email"
                        placeholder='Email'
                        value={values.email}
                        onChange={handleChange}
                    />
                    {errors.email && <div className="error-message">{errors.email}</div>}

                    <input 
                        type="password" 
                        name="password"
                        placeholder='password'
                        value={values.password}
                        onChange={handleChange}
                    />
                    {errors.password && <div className="error-message">{errors.password}</div>}

                    <input 
                        type="password" 
                        name="confirmPassword"
                        placeholder='confirm password'
                        value={values.confirmPassword}
                        onChange={handleChange}
                    />
                    {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}

                    <button type="submit">
                        send
                    </button>

                </div>
            </form>
        </>
    )
}


export default SignUp
