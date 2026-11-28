import React, { useState } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { saveShippingAddress } from '../../actions/cartActions';

function ShippingScreen() {
    const cart = useSelector((state) => state.cart)
    const { shippingAddress } = cart

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [address, setAddress] = useState(shippingAddress.address || '')
    const [city, setCity] = useState(shippingAddress.city || '')
    const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || '')
    const [country, setCountry] = useState(shippingAddress.country || '')

    const submitHandler = (e) => {
        e.preventDefault()
        dispatch(saveShippingAddress({ address, city, postalCode, country }))
        navigate('/payment')
    }

    return (
        <Container>
            <Row>
                <Col md="3"></Col>
                <Col md="6">
                    <h3 className='text-center mt-3'>Shipping</h3>
                    <Form onSubmit={submitHandler}>
                        <Form.Group controlId='address' className='mt-3'>
                            <Form.Label>Address</Form.Label>
                            <Form.Control
                                required
                                type='text'
                                placeholder='Enter address'
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                            ></Form.Control>
                        </Form.Group>

                        <Form.Group controlId='city' className='mt-3'>
                            <Form.Label>City</Form.Label>
                            <Form.Control
                                required
                                type='text'
                                placeholder='Enter city'
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                            ></Form.Control>
                        </Form.Group>

                        <Form.Group controlId='postalCode' className='mt-3'>
                            <Form.Label>Postal Code</Form.Label>
                            <Form.Control
                                required
                                type='text'
                                placeholder='Enter postal code'
                                value={postalCode}
                                onChange={(e) => setPostalCode(e.target.value)}
                            ></Form.Control>
                        </Form.Group>

                        <Form.Group controlId='country' className='mt-3'>
                            <Form.Label>Country</Form.Label>
                            <Form.Control
                                required
                                type='text'
                                placeholder='Enter country'
                                value={country}
                                onChange={(e) => setCountry(e.target.value)}
                            ></Form.Control>
                        </Form.Group>

                        <Button type='submit' variant='dark' className='mt-3'>
                            Continue
                        </Button>
                    </Form>
                </Col>
                <Col md="3"></Col>
            </Row>
        </Container>
    )
}

export default ShippingScreen
