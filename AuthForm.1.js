import React from 'react';


export default function AuthForm() {
    const [isLogin, setIsLogin] = React.useState(true);
    return (
        <div className='container'>
            <div className='form-container'>
                <div className='form-toggle'>
                    <button className='login-toggle' onClick={() => setIsLogin(true)}>
                        Login</button>
                    <button className='signup-toggle' onClick={() => setIsLogin(false)}>
                        Signup</button>
                </div>
                {isLogin ? <>
                    <div className='form'>
                        <h2>Login Form</h2>
                        <input type='email' placeholder='Email' />
                        <input type='password' placeholder='Password' />
                        <button>Login</button>
                        <a href='#'>Forgot Password?</a>
                        <p>Not a Member? <a href='#' onClick={() => setIsLogin(false)}>Sign Up</a></p>
                    </div>
                </> : <>
                    <div className='form'>
                        <h2>Signup Form</h2>
                        <input type='email' placeholder='Email' />
                        <input type='password' placeholder='Password' />
                        <input type='password' placeholder='Confirm Password' />
                        <button>Signup</button>
                    </div>
                </>}
            </div>
        </div>
    );
}
