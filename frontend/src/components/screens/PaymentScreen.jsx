import React, { useState } from 'react';
import { Form, Button, Col, Container, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { savePaymentMethod } from '../../actions/cartActions';

function PaymentScreen() {
    const cart = useSelector((state) => state.cart)

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery')

    const submitHandler = (e) => {
        e.preventDefault()
        dispatch(savePaymentMethod(paymentMethod))
        navigate('/placeorder')
    }

    return (
        <Container>
            <Row>
                <Col md="3"></Col>
                <Col md="6">
                    <h3 className='text-center mt-3'>Payment Method</h3>
                    <Form onSubmit={submitHandler}>
                        <Form.Group className='mt-3'>
                            <Form.Label as='legend'>Select Method</Form.Label>
                            <Col>
                                <Form.Check
                                    type='radio'
                                    label='Cash on Delivery'
                                    id='cod'
                                    name='paymentMethod'
                                    value='Cash on Delivery'
                                    checked={paymentMethod === 'Cash on Delivery'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className='mt-2'
                                ></Form.Check>

                                <Form.Check
                                    type='radio'
                                    label='Credit / Debit Card'
                                    id='card'
                                    name='paymentMethod'
                                    value='Credit / Debit Card'
                                    checked={paymentMethod === 'Credit / Debit Card'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className='mt-2'
                                ></Form.Check>

                                <Form.Check
                                    type='radio'
                                    label='UPI'
                                    id='upi'
                                    name='paymentMethod'
                                    value='UPI'
                                    checked={paymentMethod === 'UPI'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className='mt-2'
                                ></Form.Check>
                            </Col>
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

export default PaymentScreen
