import { useState } from 'react';
import * as Yup from 'yup';
import { Link } from 'react-router-dom';
import "./Login&SignUp.css"

const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email('thats not a valid email')
    .required('this field is required'),
  password: Yup.string()
    .required('this field is required'),
});

function Login(){
    const [values, setValues] = useState({
        email: '',
        password: '',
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
            await LoginSchema.validate(values, { abortEarly: false });

            setErrors({});
            console.log('Login Data:', values);
            alert(`تم تسجيل الدخول بنجاح للبريد: ${values.email}`);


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
                <h1>Login page</h1>
                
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
                    placeholder='Password'
                    value={values.password}
                    onChange={handleChange}
                />
                {errors.password && <div className="error-message">{errors.password}</div>}
                
                <button type="submit">
                    Login
                </button>
                
                <div className='sf'>
                  <Link to="/SignUp">signUp</Link> 
                  <a href="">forgot password?</a>
                </div>
            </div>
        </form>
        
        </>
    )
}


export default Login;