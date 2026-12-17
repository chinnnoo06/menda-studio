import { useSearchParams } from 'react-router';
import { brandVariables } from '@/utils/brand';
import { BRANDED_INVITATION, INVITATION, invitationBrand, readActivateExample } from '@/utils/data/access/activateAccount';
import { PRIVACY_NOTICE, TERMS } from '@/utils/data/access/legal';
import { AccessFrame } from '@/components/dashboard/access/AccessFrame';
import { ActivateAccountForm } from '@/components/dashboard/access/ActivateAccountForm';
import { InvalidLink } from '@/components/dashboard/access/InvalidLink';
import { CompanyBrand } from '@/components/dashboard/layout/CompanyBrand';

export const ActivateAccountPage = () => {
  const [params] = useSearchParams();
  const example = readActivateExample(params.get('ejemplo'));
  const title = <title>Activar cuenta | Menda Panel</title>;

  // Aquí irá POST /auth/owner/invitation/check con el token, antes de mostrar el formulario.
  if (!params.get('token') || example === 'enlace-no-sirve') {
    return (
      <AccessFrame>
        {title}
        <InvalidLink title="Este enlace ya no sirve" action={{ href: '/iniciar-sesion', text: '¿Ya activaste tu cuenta? Entra aquí' }}>
          Las invitaciones duran 72 horas y solo se pueden usar una vez. Pídele una nueva a Menda.
        </InvalidLink>
      </AccessFrame>
    );
  }

  const brand = invitationBrand(example === 'con-marca' ? BRANDED_INVITATION : INVITATION);
  return (
    <AccessFrame style={brandVariables(brand)} logo={<CompanyBrand brand={brand} />}>
      {title}
      <ActivateAccountForm
        key={example ?? 'normal'}
        company={brand.name}
        terms={TERMS.termsOfService}
        privacyNotice={PRIVACY_NOTICE.privacyNotice}
        emailInUse={example === 'correo-en-uso'}
        ready={example === 'lista'}
      />
    </AccessFrame>
  );
};
