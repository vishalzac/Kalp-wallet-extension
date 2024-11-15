import { Box, TextField } from '@mui/material';
import React, { useState } from 'react';
import kycForm from './../assets/kyc-form.png';
import { Switch } from 'antd';
import { useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { setIsLoggedIn } from '@src/Action/passwordAction';
import { InfoCircleOutlined } from '@ant-design/icons';
import { Button, Form, Input, Radio, Tag } from 'antd';
import type { RadioChangeEvent } from 'antd';

type RequiredMark = boolean | 'optional' | 'customize';

const customizeRequiredMark = (label: React.ReactNode, { required }: { required: boolean }) => (
  <>
    {required ? <Tag color="error">Required</Tag> : <Tag color="warning">optional</Tag>}
    {label}
  </>
);

const KYCForm: React.FC = props => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [requiredMark, setRequiredMarkType] = useState<RequiredMark>('optional');
  const [value, setValue] = useState(1);

  const onChange = (e: RadioChangeEvent) => {
    // console.log('radio checked', e.target.value);
    setValue(e.target.value);
  };
  const onRequiredTypeChange = ({ requiredMarkValue }: { requiredMarkValue: RequiredMark }) => {
    setRequiredMarkType(requiredMarkValue);
  };
  return (
    <>
      <div className="flex min-h-full flex-1 flex-col px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="text-center text-3xl font-semibold leading-9 tracking-tight text-gray-900">KYC Form</h2>
          <Box className="flex justify-center">
            <img src={kycForm} alt="Logo" style={{ width: '75%', height: 'auto' }} />
          </Box>
          <Form
            form={form}
            layout="vertical"
            initialValues={{ requiredMarkValue: requiredMark }}
            onValuesChange={onRequiredTypeChange}
            requiredMark={requiredMark === 'customize' ? customizeRequiredMark : requiredMark}>
            <Form.Item
              label={<span style={{ fontWeight: 'bold' }}>Age</span>}
              required
              tooltip="This is a required field">
              <Input placeholder="Age" />
            </Form.Item>
            <Form.Item
              required
              label={<span style={{ fontWeight: 'bold' }}>Gender</span>}
              tooltip="This is a required field">
              <Radio.Group onChange={onChange} value={value}>
                <Radio value={1}>Male</Radio>
                <Radio value={2}>Female</Radio>
              </Radio.Group>
            </Form.Item>
            <Form.Item
              label={<span style={{ fontWeight: 'bold' }}>Region</span>}
              required
              tooltip="This is a required field">
              <Input placeholder="Region" />
            </Form.Item>
            <Form.Item
              label={<span style={{ fontWeight: 'bold' }}>Country</span>}
              required
              tooltip="This is a required field">
              <Input placeholder="Country" />
            </Form.Item>
            <Form.Item>
              <button
                type="submit"
                style={{
                  background: 'linear-gradient(to right, #EF5F14, #E88947)',
                }}
                className="flex w-full justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                Submit
              </button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
    page: state.passwordReducer.page,
    isLoggedIn: state.passwordReducer.isLoggedIn,
    isSignedUp: state.passwordReducer.isSignedUp,
    enrollmentId: state.passwordReducer.enrollmentId,
  };
};

const mapDispatchToProps = {
  setIsLoggedIn,
};

export default connect(mapStateToProps, mapDispatchToProps)(KYCForm);
