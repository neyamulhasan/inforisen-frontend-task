import { motion } from 'framer-motion';
import amexLogo from '../assets/icons/payments/amex.png';
import bkashLogo from '../assets/icons/payments/bkash.png';
import cellfinLogo from '../assets/icons/payments/cellfin.png';
import citytouchLogo from '../assets/icons/payments/citytouch.png';
import dmoneyLogo from '../assets/icons/payments/dmoney.png';
import islamicWalletLogo from '../assets/icons/payments/islamic-wallet.png';
import mastercardLogo from '../assets/icons/payments/mastercard.png';
import mcashLogo from '../assets/icons/payments/mcash.png';
import meghnapayLogo from '../assets/icons/payments/meghnapay.png';
import mtbLogo from '../assets/icons/payments/mtb.png';
import nagadLogo from '../assets/icons/payments/nagad.png';
import nexuspayLogo from '../assets/icons/payments/nexuspay.png';
import okWalletLogo from '../assets/icons/payments/ok-wallet.png';
import payStationLogo from '../assets/icons/payments/pay-station-logo.png';
import payWithEpsLogo from '../assets/icons/pay-with-eps.png';
import rocketLogo from '../assets/icons/payments/rocket.png';
import tapLogo from '../assets/icons/payments/tap.png';
import unionpayLogo from '../assets/icons/payments/unionpay.png';
import upayLogo from '../assets/icons/payments/upay.png';
import visaLogo from '../assets/icons/payments/visa.png';

const PAY_STATION_METHODS = [
  { name: 'Visa', logo: visaLogo },
  { name: 'Mastercard', logo: mastercardLogo },
  { name: 'American Express', logo: amexLogo },
  { name: 'UnionPay', logo: unionpayLogo },
  { name: 'bKash', logo: bkashLogo },
  { name: 'Nagad', logo: nagadLogo },
  { name: 'Rocket', logo: rocketLogo },
  { name: 'Upay', logo: upayLogo },
  { name: 'OK Wallet', logo: okWalletLogo },
  { name: 'Tap', logo: tapLogo },
  { name: 'Islamic Wallet', logo: islamicWalletLogo },
  { name: 'CellFin', logo: cellfinLogo },
  { name: 'MTB', logo: mtbLogo },
  { name: 'CityTouch', logo: citytouchLogo },
  { name: 'Dmoney', logo: dmoneyLogo },
  { name: 'MCash', logo: mcashLogo },
];

const EPS_METHODS = [
  { name: 'Visa', logo: visaLogo },
  { name: 'Mastercard', logo: mastercardLogo },
  { name: 'American Express', logo: amexLogo },
  { name: 'NexusPay', logo: nexuspayLogo },
  { name: 'UnionPay', logo: unionpayLogo },
  { name: 'Rocket', logo: rocketLogo },
  { name: 'OK Wallet', logo: okWalletLogo },
  { name: 'bKash', logo: bkashLogo },
  { name: 'Tap', logo: tapLogo },
  { name: 'MeghnaPay', logo: meghnapayLogo },
  { name: 'Nagad', logo: nagadLogo },
  { name: 'MCash', logo: mcashLogo },
  { name: 'Upay', logo: upayLogo },
  { name: 'CellFin', logo: cellfinLogo },
];

function GatewayTile({ method }) {
  return (
    <motion.div
      whileHover={{ y: -2, borderColor: 'rgba(255, 122, 42, 0.7)' }}
      className="flex h-[68px] items-center justify-center rounded-[10px] border border-[#d8945c]/30 bg-[linear-gradient(125deg,#070402_18%,#221107_38%,#080503_54%,#221107_72%,#070402_90%)] p-3 transition-colors duration-200 sm:h-[74px]"
    >
      <img
        src={method.logo}
        alt={method.name}
        loading="lazy"
        decoding="async"
        className="max-h-10 max-w-[85%] object-contain"
      />
    </motion.div>
  );
}

export default function PaymentGateways() {
  return (
    <section id="gateways" className="relative overflow-hidden bg-black pt-10 pb-20 lg:pb-24">
      <div className="container-main relative z-10 space-y-16">
        {/* Verified by Pay Station */}
        <div className="relative rounded-[18px] border border-[#ff7a2a]/65 bg-black px-5 pb-7 pt-12 sm:px-9 sm:pb-9 sm:pt-14">
          <div className="absolute -top-10 left-6 flex flex-col items-start bg-black px-4 sm:left-14">
            <span className="mb-0.5 text-[11px] font-semibold leading-none tracking-wide text-white sm:text-[12px]">
              Verified by
            </span>
            <img
              src={payStationLogo}
              alt="Pay Station"
              loading="lazy"
              decoding="async"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-8">
            {PAY_STATION_METHODS.map((method) => (
              <GatewayTile key={`ps-${method.name}`} method={method} />
            ))}
          </div>
        </div>

        {/* Pay With EPS */}
        <div className="relative rounded-[18px] border border-[#ff7a2a]/65 bg-black px-5 pb-7 pt-11 sm:px-9 sm:pb-9 sm:pt-12">
          <div className="absolute -top-6 left-6 flex items-center bg-black px-4 sm:left-14">
            <img
              src={payWithEpsLogo}
              alt="Pay With EPS"
              loading="lazy"
              decoding="async"
              className="h-11 w-auto object-contain sm:h-12"
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-7">
            {EPS_METHODS.map((method) => (
              <GatewayTile key={`eps-${method.name}`} method={method} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
