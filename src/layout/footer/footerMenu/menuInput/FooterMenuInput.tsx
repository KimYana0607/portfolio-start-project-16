import {S} from './FooterMenuInput_Styles.ts';
import emailjs from '@emailjs/browser';
import {ElementRef, useRef} from "react";

export const FooterMenuInput: React.FC = () => {
    const form = useRef<ElementRef<'form'>>(null);

    const sendEmail = (e: any) => {
        e.preventDefault();

        if (!form.current) return;

        emailjs
            .sendForm('service_957j8tr', 'template_o0n65ds', form.current, {
                publicKey: 'Ef_f43SaLSklvP0Up',
            })
            .then(
                () => {
                    console.log('SUCCESS!');
                },
                (error) => {
                    console.log('FAILED...', error.text);
                },
            );
        e.target.reset();
    };

    return (
        <S.Form ref={form} onSubmit={sendEmail}>
            <S.Title>CONTACT ME</S.Title>

            <S.InputList>
                <S.TextArea required placeholder={'Message'} as="textarea" name={'message'}></S.TextArea>
                <S.Input required type={'email'} placeholder={'Enter your email'} name={'user_name'}></S.Input>
                <S.Button type={'submit'}>Send</S.Button>
            </S.InputList>
        </S.Form>

    );
};