import { useEffect, useState, type ReactNode } from 'react';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Globe,
  Lock,
  UserRound,
  type LucideIcon,
} from 'lucide-react';

import { useNavigate } from 'react-router';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { LoadingIntro } from '../components/common/Loading';
import Select from '../components/common/Select';

import { LANGUAGES } from '../utils/constants';
import { useAppDispatch } from '../app/hooks';
import { login } from '../features/authSlice';

import { Trans, useTranslation } from 'react-i18next';
import backgroundLogin from '../assets/images/background-login.webp';
import { Toast } from '../utils/Toast';
import appI18n from '../i18n';

// Message is a function so it follows the language selected at validation time.
const required = () => appI18n.t('common.required');

const validationSchema = Yup.object().shape({
  userid: Yup.string().required(required),

  password: Yup.string().required(required),
});

// The entrance animations wait until the loading intro is gone.
const INTRO_MS = 3000;
const AFTER_INTRO = { transitionDelay: `${INTRO_MS}ms` };

// Card look of the shared Input / Select. "!" wins over the component's own classes.
const CONTROL =
  'h-12 text-ellipsis rounded-[14px]! bg-[#020d0a]/36! pl-12 max-lg:text-base!';

// Browsers paint autofilled fields light; the endless transition keeps them dark.
const AUTOFILL =
  'autofill:[transition:background-color_99999s] autofill:[-webkit-text-fill-color:#fff]';

/** Input look; a field with an error keeps the red border of the component. */
const inputClass = (error?: string) =>
  `${CONTROL} ${AUTOFILL} placeholder:text-white/66! ${error ? '' : 'not-focus:border-white/16!'}`;

type FieldProps = { icon: LucideIcon; children: ReactNode };

/** Shared form control with an icon inside its left edge. */
const Field = ({ icon: Icon, children }: FieldProps) => (
  <div className="relative">
    {children}
    <Icon
      size={18}
      strokeWidth={1.9}
      className="pointer-events-none absolute left-[17px] top-[37px] text-emerald-200"
    />
  </div>
);

const Login = () => {
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const { t, i18n } = useTranslation();

  const savedLang = localStorage.getItem('lang') || 'en';

  const formik = useFormik({
    initialValues: {
      userid: '',
      password: '',
      language: savedLang,
    },

    validationSchema,

    onSubmit: async (data) => {
      const { userid, password } = data;

      const result = await dispatch(
        login({
          userid,
          password,
        }),
      );

      if (login.fulfilled.match(result)) {
        navigate('/');
      } else {
        Toast.fire({
          icon: 'error',
          title: result.payload as string,
        });
      }
    },
  });

  useEffect(() => {
    i18n.changeLanguage(savedLang);
  }, [i18n, savedLang]);

  const [showPassword, setShowPassword] = useState(false);

  const userIdError = formik.touched.userid ? formik.errors.userid : undefined;
  const passwordError = formik.touched.password
    ? formik.errors.password
    : undefined;

  // Burmese has marks above and below its letters, so headings need taller lines.
  const isBurmese = i18n.language === 'mm';

  return (
    // The document never scrolls (see index.css), so small screens scroll this box.
    <div className="h-dvh overflow-y-auto bg-[#081c1b] text-white scrollbar-thin-emerald">
      <LoadingIntro duration={INTRO_MS} />

      <main className="relative isolate flex min-h-full flex-col gap-8 overflow-hidden px-[clamp(24px,5vw,96px)] py-[clamp(24px,min(5vw,7vh),72px)] lg:flex-row lg:gap-12">
        {/* BACKGROUND */}
        <img
          src={backgroundLogin}
          alt=""
          style={AFTER_INTRO}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_100%] transition-[scale] duration-2600 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none starting:scale-105"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#081c1b]/70 to-[#081c1b]/56 lg:bg-linear-to-r lg:from-[#081c1b]/42 lg:via-[#081c1b]/30 lg:via-42% lg:to-[#081c1b]/0 lg:to-60%" />

        {/* LEFT */}
        <section className="flex min-w-0 flex-col gap-6 lg:flex-1 lg:justify-between lg:gap-14">
          <h1
            className={`w-max max-w-full text-[clamp(min(48px,13vw),min(6.6vw,11.4vh),100px)] font-light tracking-[-0.035em] ${isBurmese ? 'leading-normal' : 'leading-none'}`}
          >
            {t('main.login_title_1')}
            <strong className="block font-bold text-emerald-200">
              {t('main.login_title_2')}
            </strong>
            <span className="mt-[22px] flex items-center gap-[18px] pl-1 text-xl font-semibold uppercase leading-none tracking-[0.34em]">
              {t('main.website')}
              <span className="h-px min-w-16 flex-1 bg-linear-to-r from-white/75 via-[#ffe2ab]/90 via-70% to-[#ffe2ab]/0" />
            </span>
          </h1>

          <p className="max-w-[640px] text-pretty text-[15px] font-medium leading-[1.7] text-white/80 sm:text-[17px]">
            <Trans
              i18nKey="main.app_description"
              components={{
                hl: <strong className="font-bold text-white" />,
                cms: <strong className="font-bold text-emerald-200" />,
              }}
            />
          </p>
        </section>

        {/* RIGHT: equal space above (before:) and below keeps the card centered */}
        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col before:flex-1 lg:flex-none">
          <form
            onSubmit={formik.handleSubmit}
            style={AFTER_INTRO}
            className="relative flex flex-col gap-[clamp(15px,2vh,18px)] rounded-[28px] bg-[radial-gradient(260px_320px_at_0%_44%,rgba(255,214,150,0.2),transparent_76%),linear-gradient(rgba(14,58,52,0.72),rgba(5,26,25,0.84))] px-6 pb-[clamp(30px,4.4vh,40px)] pt-[clamp(28px,4.2vh,38px)] shadow-[0_36px_90px_rgba(2,13,10,0.5)] backdrop-blur-[36px] backdrop-saturate-[0.7] transition-[opacity,translate] duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:px-[38px] starting:translate-y-[18px] starting:opacity-0 [&_.text-red-400]:text-red-200"
          >
            {/* LIGHT RIM */}
            <span className="pointer-events-none absolute inset-0 rounded-[28px] bg-[radial-gradient(360px_300px_at_0%_44%,rgba(255,232,186,0.95),transparent_74%),linear-gradient(rgba(255,255,255,0.3),rgba(255,255,255,0.09))] p-[1.5px] [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]" />

            {/* HEADER */}
            <div className="mb-2.5">
              <h2
                className={`text-balance text-[clamp(28px,min(9.6vw,5vh),40px)] font-bold tracking-[-0.02em] ${isBurmese ? 'leading-normal' : 'leading-[1.1]'}`}
              >
                {t('main.welcome_back')}
              </h2>
              <p className="mt-1.5 font-medium leading-[1.4] text-white/82">
                {t('main.sign_in_to_continue')}
              </p>
            </div>

            {/* USER ID */}
            <Field icon={UserRound}>
              <Input
                label={t('main.user_id')}
                type="text"
                name="userid"
                value={formik.values.userid}
                onChange={formik.handleChange}
                placeholder={t('main.enter_user_id')}
                helperText={userIdError}
                customClassNameInput={inputClass(userIdError)}
              />
            </Field>

            {/* PASSWORD */}
            <Field icon={Lock}>
              <Input
                label={t('main.password')}
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                placeholder={t('main.enter_password')}
                helperText={passwordError}
                // Edge draws its own reveal button; hide it, ours is next to it.
                customClassNameInput={`${inputClass(passwordError)} pr-12 [&::-ms-reveal]:hidden`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((shown) => !shown)}
                aria-label={t(
                  showPassword ? 'main.hide_password' : 'main.show_password',
                )}
                className="absolute right-0.5 top-[22px] grid h-12 w-[46px] cursor-pointer place-items-center rounded-[14px] text-white/82 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-emerald-400/50"
              >
                {showPassword ? (
                  <Eye size={20} strokeWidth={1.7} />
                ) : (
                  <EyeOff size={20} strokeWidth={1.7} />
                )}
              </button>
            </Field>

            {/* LANGUAGE */}
            <Field icon={Globe}>
              <Select
                label={t('main.language')}
                name="language"
                options={LANGUAGES}
                value={formik.values.language}
                onChange={(e) => {
                  const lang = e.target.value;

                  // First, so that error messages on screen switch language too.
                  i18n.changeLanguage(lang);

                  formik.setFieldValue('language', lang);

                  localStorage.setItem('lang', lang);
                }}
                customClassNameSelect={`${CONTROL} not-aria-expanded:border-white/16!`}
              />
            </Field>

            {/* BUTTON */}
            <div className="relative mt-2.5 grid rounded-[14px] bg-emerald-700 shadow-[0_14px_34px_rgba(0,188,125,0.32)]">
              <Button
                type="submit"
                label={t('main.login')}
                className="h-[52px] rounded-[14px]! text-base! font-semibold! text-white!"
              />
              <ArrowRight
                size={20}
                className="pointer-events-none absolute right-5 top-4"
              />
            </div>
          </form>

          {/* FOOTER */}
          <p className="flex min-h-12 flex-1 items-end justify-center text-xs font-medium leading-[1.4] text-white/76 lg:min-h-10 lg:justify-end">
            {t('main.carbon_management_website')} © {new Date().getFullYear()}
          </p>
        </div>
      </main>
    </div>
  );
};

export default Login;
