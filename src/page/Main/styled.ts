import { Button, Typography } from 'antd';
import Input from 'antd/es/input/Input';
import styled from 'styled-components';

export const Root = styled.div`
  width: 100%;
  min-height: 100vh;
  background: #eee;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Container = styled.div`
  width: 400px;
  min-height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
  position: relative;
`;

export const HeaderContainer = styled.div`
  width: 100%;
  height: 45px;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  padding: 0 15px;
  box-sizing: border-box;
  border-bottom: 1px #d9d9d9 solid;
`;

export const HeaderLogoWrapper = styled.div`
  font-size: 16px;
  font-weight: bold;
  margin: 0 auto;
`;

export const HeaderMenuWrapper = styled(Button)`
  &&& {
    background: #f5f5f5;
    border: 0;
  }
`;

export const BodyContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const TitleContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 40px;
  box-sizing: border-box;
  gap: 4px;
`;

export const TitleTypo = styled(Typography)`
  &&& {
    font-size: 24px;
    font-weight: bold;
    margin-top: 20px;
  }
`;

export const SubtitleTypo = styled(Typography)`
  &&& {
    font-size: 14px;
    margin-top: 5px;
  }
`;

export const CaptionTypo = styled(Typography)`
  &&& {
    font-size: 12px;
    text-align: center;
  }
`;

export const ContentContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 20px;
`;

export const ContentTypo = styled(Typography)`
  &&& {
    font-size: 12px;
    padding: 0 40px;
    box-sizing: border-box;
  }
`;

export const ContentButton = styled(Button)`
  width: 340px;
  height: 60px;
  box-sizing: border-box;
  padding: 20px;
  border: 1px #d9d9d9 solid;
  border-radius: 8px;
`;

export const ContentButtonTypo = styled(Typography)`
  font-size: 14px;
`;

export const InputContainer = styled.div`
  width: 100%;
  height: 45px;
  display: flex;
  align-items: center;
  padding: 0 15px;
  box-sizing: border-box;
  position: absolute;
  bottom: 0;
  left: 0;
`;

export const ContentInput = styled(Input)`
  &&& {
    border-radius: 15px;
  }
`;

export const ContentSubmitButton = styled(Button)`
  background: #111;
  color: white;
  position: absolute;
  top: 10px;
  right: 20px;
`;
