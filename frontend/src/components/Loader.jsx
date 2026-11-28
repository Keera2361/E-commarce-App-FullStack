import React from 'react'
import { Spinner } from 'react-bootstrap'

function Loader() {
    return (
        <div className='d-flex justify-content-center align-items-center' style={{ minHeight: '200px' }}>
            <Spinner
                animation='border'
                role='status'
                style={{
                    height: '50px',
                    width: '50px',
                }}
            >
                <span className='visually-hidden'>Loading...</span>
            </Spinner>
        </div>
    )
}

export default Loader
