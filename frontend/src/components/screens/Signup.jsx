import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Form, Button, Row, Col } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import Loader from '../Loader.jsx';
import Message from '../Message.jsx';
import { signup } from '../../actions/userActions';
import { USER_SIGNUP_RESET } from '../../constants/userConstants';

function Signup() {
  const [formValues, setFormValues] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false
  })

  const [formErrors, setFormErrors] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const userSignup = useSelector((state) => state.userSignup)
  const { loading, error, success, message } = userSignup

  const userLogin = useSelector((state) => state.userLogin)
  const { userInfo } = userLogin

  useEffect(() => {
    if (userInfo) {
      navigate('/')
    }
  }, [navigate, userInfo])

  useEffect(() => {
    if (success) {
      // Redirect to login page with success message after 2 seconds
      const timer = setTimeout(() => {
        dispatch({ type: USER_SIGNUP_RESET })
        navigate('/login?signup=success')
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [success, navigate, dispatch])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;

    setFormValues({
      ...formValues,
      [name]: newValue
    })

    validateField(name, newValue)
  }

  const isFormValid = () => {
    return Object.values(formErrors).every((error) => error === null) && Object.values(formValues).every((value) => value !== "" && value !== false)
  }

  const getValidationClass = (name) => {
    if (formValues[name] === "") return "";
    return formErrors[name] ? "is-invalid" : "is-valid"
  }

  const validateField = (name, value) => {
    let errorMessage = null;
    switch (name) {
      case "firstname":
      case "lastname":
        if (!value) {
          errorMessage = "This field is required..."
        }
        break;
      case "email":
        const emailRegeX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegeX.test(value)) {
          errorMessage = "Invalid email format..."
        }
        break;
      case "password":
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(value)) {
          errorMessage = `
          Password must be contain at least 8 characters 
          At least 1 uppercase letter
          At least 1 lowercase letter
          At least 1 numeric digit
          At least 1 special character
          `
        }
        break;
      case "confirmPassword":
        if (value !== formValues.password) {
          errorMessage = "Password do not match..."
        }
        break;
      case "termsAccepted":
        if (!value) {
          errorMessage = "You must Accept the terms and conditions..."
        }
        break;
      default:
        break;
    }

    setFormErrors({
      ...formErrors,
      [name]: errorMessage
    })
  }

  const submitHandler = (e) => {
    e.preventDefault()
    if (isFormValid()) {
      dispatch(signup(
        formValues.firstname,
        formValues.lastname,
        formValues.email,
        formValues.password
      ))
    }
  }

  return (
    <>
      <Container>
        <Row>
          <Col md="3"></Col>
          <Col md="6">
            <Form onSubmit={submitHandler}>
              <h3 className='text-center mt-2'>Signup Here</h3>

              {error && <Message variant='danger'>{error}</Message>}
              {success && (
                <Message variant='success'>
                  {message?.detail || 'Registration successful! Redirecting to login...'}
                </Message>
              )}
              {loading && <Loader />}

              <Form.Group controlId='firstname' className='mt-3'>
                <Form.Label>First Name</Form.Label>
                <Form.Control
                  type='text'
                  placeholder='Enter your first name'
                  name="firstname"
                  value={formValues.firstname}
                  onChange={handleChange}
                  isInvalid={!!formErrors.firstname}
                  className={getValidationClass("firstname")}
                >
                </Form.Control>
                <Form.Control.Feedback type='invalid'>
                  {formErrors.firstname}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId='lastname' className='mt-3'>
                <Form.Label>Last Name</Form.Label>
                <Form.Control
                  type='text'
                  placeholder='Enter your last name'
                  name="lastname"
                  value={formValues.lastname}
                  onChange={handleChange}
                  isInvalid={!!formErrors.lastname}
                  className={getValidationClass("lastname")}
                ></Form.Control>
                <Form.Control.Feedback type='invalid'>
                  {formErrors.lastname}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId='email' className='mt-3'>
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type='email'
                  placeholder='Enter your email'
                  name="email"
                  value={formValues.email}
                  onChange={handleChange}
                  isInvalid={!!formErrors.email}
                  className={getValidationClass("email")}
                ></Form.Control>
                <Form.Control.Feedback type='invalid'>
                  {formErrors.email}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId='pass1' className='mt-3'>
                <Form.Label>Password</Form.Label>
                <div style={{ position: 'relative' }}>
                  <Form.Control
                    type={showPassword ? 'text' : 'password'}
                    placeholder='Enter your password'
                    name="password"
                    value={formValues.password}
                    onChange={handleChange}
                    isInvalid={!!formErrors.password}
                    className={getValidationClass("password")}
                  ></Form.Control>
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
                      zIndex: 10,
                    }}
                    type='button'
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </Button>
                </div>
                <Form.Control.Feedback type='invalid'>
                  {formErrors.password}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId='pass2' className='mt-3'>
                <Form.Label>Confirm Password</Form.Label>
                <div style={{ position: 'relative' }}>
                  <Form.Control
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder='Enter your confirm password'
                    name="confirmPassword"
                    value={formValues.confirmPassword}
                    onChange={handleChange}
                    isInvalid={!!formErrors.confirmPassword}
                    className={getValidationClass("confirmPassword")}
                  ></Form.Control>
                  <Button
                    variant='outline-secondary'
                    size='sm'
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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
                      zIndex: 10,
                    }}
                    type='button'
                  >
                    {showConfirmPassword ? 'Hide' : 'Show'}
                  </Button>
                </div>
                <Form.Control.Feedback type='invalid'>
                  {formErrors.confirmPassword}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mt-3">
                <Form.Check
                  required
                  type="checkbox"
                  label="I agree to terms and conditions"
                  name="termsAccepted"
                  value={formValues.termsAccepted}
                  checked={formValues.termsAccepted}
                  onChange={handleChange}
                  isInvalid={!!formErrors.termsAccepted}
                  className={getValidationClass("termsAccepted")}
                />
                <Form.Control.Feedback type='invalid'>
                  {formErrors.termsAccepted}
                </Form.Control.Feedback>
              </Form.Group>

              <Button type='submit' className='mt-3' variant='dark' disabled={!isFormValid()}>
                Register
              </Button>
            </Form>

            <Row className='py-3'>
              <Col>
                Already have an account? <Link to='/login'>Login</Link>
              </Col>
            </Row>
          </Col>
          <Col md="3"></Col>
        </Row>
      </Container>
    </>
  )
}

export default Signup
