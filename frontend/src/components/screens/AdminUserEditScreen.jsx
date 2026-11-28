import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import Loader from '../Loader.jsx';
import Message from '../Message.jsx';
import { getUserById, updateUser } from '../../actions/userActions';
import { USER_UPDATE_RESET } from '../../constants/userConstants';

function AdminUserEditScreen() {
    const { id } = useParams()
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [isAdmin, setIsAdmin] = useState(false)

    const userDetails = useSelector((state) => state.userDetails)
    const { loading, error, user } = userDetails

    const userUpdate = useSelector((state) => state.userUpdate)
    const { loading: loadingUpdate, error: errorUpdate, success: successUpdate } = userUpdate

    useEffect(() => {
        if (successUpdate) {
            dispatch({ type: USER_UPDATE_RESET })
            navigate('/admin/userlist')
        } else {
            if (!user.name || user._id !== Number(id)) {
                dispatch(getUserById(id))
            } else {
                const nameParts = user.name ? user.name.split(' ') : ['', '']
                setFirstName(nameParts[0] || '')
                setLastName(nameParts.slice(1).join(' ') || '')
                setEmail(user.email || '')
                setIsAdmin(user.isAdmin || false)
            }
        }
    }, [dispatch, id, user, successUpdate, navigate])

    const submitHandler = (e) => {
        e.preventDefault()
        dispatch(updateUser({
            _id: id,
            first_name: firstName,
            last_name: lastName,
            email: email,
            isAdmin: isAdmin,
        }))
    }

    return (
        <>
            <Link to='/admin/userlist' className='btn btn-dark my-3'>
                Go Back
            </Link>

            <Container>
                <Row>
                    <Col md="3"></Col>
                    <Col md="6">
                        <h3 className='text-center'>Edit User</h3>

                        {loadingUpdate && <Loader />}
                        {errorUpdate && <Message variant='danger'>{errorUpdate}</Message>}

                        {loading ? (
                            <Loader />
                        ) : error ? (
                            <Message variant='danger'>{error}</Message>
                        ) : (
                            <Form onSubmit={submitHandler}>
                                <Form.Group controlId='firstName' className='mt-2'>
                                    <Form.Label>First Name</Form.Label>
                                    <Form.Control
                                        type='text'
                                        placeholder='Enter first name'
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                    ></Form.Control>
                                </Form.Group>

                                <Form.Group controlId='lastName' className='mt-2'>
                                    <Form.Label>Last Name</Form.Label>
                                    <Form.Control
                                        type='text'
                                        placeholder='Enter last name'
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                    ></Form.Control>
                                </Form.Group>

                                <Form.Group controlId='email' className='mt-2'>
                                    <Form.Label>Email Address</Form.Label>
                                    <Form.Control
                                        type='email'
                                        placeholder='Enter email'
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    ></Form.Control>
                                </Form.Group>

                                <Form.Group controlId='isadmin' className='mt-3'>
                                    <Form.Check
                                        type='checkbox'
                                        label='Is Admin'
                                        checked={isAdmin}
                                        onChange={(e) => setIsAdmin(e.target.checked)}
                                    ></Form.Check>
                                </Form.Group>

                                <Button type='submit' variant='dark' className='mt-3'>
                                    Update
                                </Button>
                            </Form>
                        )}
                    </Col>
                    <Col md="3"></Col>
                </Row>
            </Container>
        </>
    )
}

export default AdminUserEditScreen
