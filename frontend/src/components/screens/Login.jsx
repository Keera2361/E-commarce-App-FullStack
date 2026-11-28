import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Form, Button, Row, Col } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import Loader from '../Loader.jsx';
import Message from '../Message.jsx';
import { login } from '../../actions/userActions';

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const userLogin = useSelector((state) => state.userLogin)
    const { loading, error, userInfo } = userLogin

    // Check for signup success message from query params
    const searchParams = new URLSearchParams(window.location.search)
    const signupSuccess = searchParams.get('signup')

    useEffect(() => {
        if (userInfo) {
            navigate('/')
        }
    }, [navigate, userInfo])

    const submitHandler = (e) => {
        e.preventDefault()
        dispatch(login(email, password))
    }

    return (
        <>
            <Container>
                <Row>
                    <Col md="3"></Col>
                    <Col md="6">
                        <Form onSubmit={submitHandler}>
                            <h3 className='text-center mt-2'>Login</h3>

                            {signupSuccess === 'success' && (
                                <Message variant='success'>
                                    Registration successful! You can now login to your account.
                                </Message>
                            )}

                            {error && <Message variant='danger'>{error}</Message>}
                            {loading && <Loader />}

                            <Form.Group controlId='email' className='mt-3'>
                                <Form.Label>Email Address</Form.Label>
                                <Form.Control
                                    type='email'
                                    placeholder='Enter your email'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                >
                                </Form.Control>
                            </Form.Group>

                            <Form.Group controlId='password' className='mt-3'>
                                <Form.Label>Password</Form.Label>
                                <div style={{ position: 'relative' }}>
                                    <Form.Control
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder='Enter your password'
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    >
                                    </Form.Control>
                                    <Button
                                        variant='outline-secondary'
                                        size='sm'
                                        onClick={() => setShowPassword(!showPassword)}
                                        style={{
                                            position: 'absolute',
                                            right: '5px',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            border: 'none',
                                            background: 'none',
                                            color: '#6c757d',
                                            fontSize: '14px',
                                            padding: '2px 8px',
                                        }}
                                        type='button'
                                    >
                                        {showPassword ? 'Hide' : 'Show'}
                                    </Button>
                                </div>
                            </Form.Group>

                            <Button type='submit' variant='dark' className='mt-3'>
                                Login
                            </Button>
                        </Form>

                        <Row className='py-3'>
                            <Col>
                                New User? <Link to='/signup'>Sign Up</Link>
                            </Col>
                        </Row>
                    </Col>
                    <Col md="3"></Col>
                </Row>
            </Container>
        </>
    )
}

export default Login
