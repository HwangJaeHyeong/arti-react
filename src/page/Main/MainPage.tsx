import { ArrowUpOutlined, MenuOutlined } from '@ant-design/icons';
import { useState } from 'react';

import {
  BodyContainer,
  CaptionTypo,
  Container,
  ContentButton,
  ContentButtonTypo,
  ContentContainer,
  ContentInput,
  ContentSubmitButton,
  ContentTypo,
  HeaderContainer,
  HeaderLogoWrapper,
  HeaderMenuWrapper,
  InputContainer,
  Root,
  SubtitleTypo,
  TitleContainer,
  TitleTypo,
} from './styled';

type StepType = '1' | '2' | '3';

export const MainPage = () => {
  const [step, setStep] = useState<StepType>('1');

  const onClickContentButton = (value: StepType) => () => {
    setStep(value);
    return;
  };

  return (
    <Root>
      <Container>
        <HeaderContainer>
          <HeaderMenuWrapper shape='circle'></HeaderMenuWrapper>
          <HeaderLogoWrapper>Arti</HeaderLogoWrapper>
          <HeaderMenuWrapper shape='circle'>
            <MenuOutlined />
          </HeaderMenuWrapper>
        </HeaderContainer>
        <BodyContainer>
          <TitleContainer>
            <TitleTypo>별이 빛나는 밤</TitleTypo>
            <SubtitleTypo>1889, 고흐</SubtitleTypo>
            <CaptionTypo>
              거친 붓질과 소용돌이치는 선율적 곡선으로 내면의 감정을 시각화한
              후기 인상주의 걸작으로, 표현주의의 선구적 전환점을 이룬 작품.
            </CaptionTypo>
          </TitleContainer>

          {step === '1' && (
            <ContentContainer>
              <ContentButton onClick={onClickContentButton('2')}>
                <ContentButtonTypo>
                  {'고흐는 왜 ‘밤’을 이렇게 밝게 그렸을까?'}
                </ContentButtonTypo>
              </ContentButton>
              <ContentButton>
                <ContentButtonTypo>
                  {'소용돌이치는 하늘은 무엇을 상징하는가?'}
                </ContentButtonTypo>
              </ContentButton>
              <ContentButton>
                <ContentButtonTypo>
                  {'왜 마을은 고요하고 하늘만 격렬한가?'}
                </ContentButtonTypo>
              </ContentButton>
              <ContentButton>
                <ContentButtonTypo>
                  {'‘별이 빛나는 밤’은 절망의 그림인가, 희망의 그림인가?'}
                </ContentButtonTypo>
              </ContentButton>
            </ContentContainer>
          )}
          {step === '2' && (
            <ContentContainer>
              <ContentTypo>
                Q. 고흐는 왜 ‘밤’을 이렇게 밝게 그렸을까?
                <br />
                A. 고흐에게 밤은 단순한 어둠이 아니라 정신적 각성과 신앙적 빛의
                세계였다. 그는 “나는 밤을 낮보다 더 강렬하게 사랑한다”고 썼으며,
                생레미 정신병원 시절의 고독과 내면의 폭풍 속에서도 별빛을 통해
                구원의 희망을 표현했다. 즉, 그는 현실의 어둠을 밝히려는 의지로서
                ‘빛나는 밤’을 그린 것이다.
              </ContentTypo>
              <ContentButton onClick={onClickContentButton('1')}>
                <ContentButtonTypo>
                  {'‘빛나는 하늘’은 실제 자연의 관찰인가, 내면의 환상인가?'}
                </ContentButtonTypo>
              </ContentButton>
              <ContentButton>
                <ContentButtonTypo>
                  {'고요한 마을과 격렬한 하늘의 대비는 무엇을 의미하나?'}
                </ContentButtonTypo>
              </ContentButton>
              <ContentButton>
                <ContentButtonTypo>
                  {'이 작품은 절망의 표현인가, 희망의 선언인가?'}
                </ContentButtonTypo>
              </ContentButton>
              <ContentButton>
                <ContentButtonTypo>
                  {'미술사적으로 ‘별이 빛나는 밤’은 어떤 전환점인가?'}
                </ContentButtonTypo>
              </ContentButton>
            </ContentContainer>
          )}
        </BodyContainer>
        <InputContainer>
          <ContentInput />
          <ContentSubmitButton shape='circle' size='small'>
            <ArrowUpOutlined />
          </ContentSubmitButton>
        </InputContainer>
      </Container>
    </Root>
  );
};
