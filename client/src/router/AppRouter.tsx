import { Switch, Route, Redirect } from "wouter";

import Home from "../pages/Home";
import UnitedStates from "../pages/UnitedStates";
import Contact from "../pages/Contact";
import Compare from "../pages/Compare";
import CreditReadiness from "../pages/CreditReadiness";
import CreditResults from "../pages/CreditResults";
import Apply from "../pages/Apply";
import EmailLanding from "../pages/EmailLanding";
import ReferralLanding from "../pages/ReferralLanding";
import FAQ from "../pages/FAQ";
import HowItWorks from "../pages/HowItWorks";
import Privacy from "../pages/privacy";
import DeleteAccount from "../pages/DeleteAccount"; // BF_WEBSITE_DELETE_ACCOUNT_v170
import Book from "../pages/Book"; // BF_WEBSITE_BOOKING_v173
import NotFound from "../pages/NotFound";
import StaffLogin from "../pages/StaffLogin";
import PartnerLogin from "../pages/PartnerLogin";
import SystemStatus from "../pages/SystemStatus";
import MainLayout from "@/layouts/MainLayout";
import TermsPage from "../pages/TermsPage";
import SmsInfo from "../pages/SmsInfo";

import Industries from "../pages/Industries";
import IndustryDetail from "../pages/IndustryDetail";
import Products from "../pages/Products";
import ProductDetail from "../pages/ProductDetail";
import GetTheApp from "../pages/GetTheApp"; // BF_WEBSITE_APP_LAUNCH_v1
import AppDrawRules from "../pages/AppDrawRules"; // BF_WEBSITE_APP_LAUNCH_v1
import EquipmentTax2026 from "../pages/EquipmentTax2026"; // BF_WEBSITE_EQUIPMENT_TAX_2026_v1
import LenderCriteria from "../pages/LenderCriteria"; // BF_WEBSITE_LENDER_CRITERIA_v1
import Construction from "../pages/Construction"; // BF_WEBSITE_CONSTRUCTION_US_v1

export function AppRouter() {
  return (
    <MainLayout>
      <Switch>
        <Route path="/" component={Home} />
        {/* BF_WEBSITE_US_v19 - landing page for the US ad campaign. */}
        <Route path="/us" component={UnitedStates} />
        <Route path="/usa" component={UnitedStates} />
        <Route path="/e/:slug">{(params) => <EmailLanding slug={(params as { slug?: string }).slug} />}</Route>
        {/* BF_WEBSITE_REFERRAL_LANDING_v1 */}
        <Route path="/r/f/:code">{(params) => <ReferralLanding code={(params as { code?: string }).code} variant="funding" />}</Route>
        <Route path="/r/b/:code">{(params) => <ReferralLanding code={(params as { code?: string }).code} variant="both" />}</Route>
        <Route path="/industries" component={Industries} />
        <Route path="/industries/:slug">
          {(params) => <IndustryDetail slug={params.slug} />}
        </Route>
        {/* BF_WEBSITE_PRODUCT_404_REDIRECTS_v1 - Search Console 404s.
            Products render at /products/:slug. These two were linked
            without the prefix, and the LOC page uses the slug "loc". */}
        <Route path="/business-line-of-credit">
          {() => <Redirect to="/products/loc" />}
        </Route>
        <Route path="/media-financing">
          {() => <Redirect to="/products/media-financing" />}
        </Route>
        <Route path="/products" component={Products} />
        <Route path="/products/:slug">
          {(params) => <ProductDetail slug={params.slug} />}
        </Route>
        <Route path="/apply" component={Apply} />
        <Route path="/contact" component={Contact} />
        <Route path="/lender-criteria" component={LenderCriteria} />
        <Route path="/construction"><Construction /></Route>
        <Route path="/construction/:trade">{(params) => <Construction trade={(params as { trade?: string }).trade} />}</Route>
        <Route path="/credit-readiness" component={CreditReadiness} />
        <Route path="/credit-results" component={CreditResults} />
        {/* BF_WEBSITE_ONE_READINESS_v1 - the orphan capital-readiness flow
            (parallel scoring system from an old site rebuild, never linked
            anywhere) is gone; anything hitting the old URL lands on the one
            real readiness check. */}
        <Route path="/capital-readiness">
          {() => <Redirect to="/credit-readiness" />}
        </Route>
        <Route path="/capital-readiness-score">
          {() => <Redirect to="/credit-readiness" />}
        </Route>
        <Route path="/compare" component={Compare} />
        <Route path="/product-comparison" component={Compare} />
        <Route path="/how-it-works" component={HowItWorks} />
        <Route path="/faq" component={FAQ} />
        <Route path="/equipment-tax-2026" component={EquipmentTax2026} />
        <Route path="/budget-2026">{() => <Redirect to="/equipment-tax-2026" />}</Route>
        <Route path="/privacy" component={Privacy} />
        <Route path="/delete-account" component={DeleteAccount} />
        <Route path="/book">{() => <Book />}</Route>
        {/* BF_WEBSITE_BOOK_TEAM_v1 - the Personal Guarantee Insurance team page: Todd and Andrew in turn */}
        <Route path="/book-pgi">{() => <Book team="pgi" />}</Route>
        {/* BF_WEBSITE_BOOKING_PER_STAFF_v174 - per-advisor links: /book-todd (and /book/todd) */}
        <Route path="/book/:slug">{(params: { slug: string }) => <Book slug={params.slug} />}</Route>
        <Route path="/terms" component={TermsPage} />
        <Route path="/sms" component={SmsInfo} />
        <Route path="/app" component={GetTheApp} />
        <Route path="/app-draw-rules" component={AppDrawRules} />
        <Route path="/staff-login" component={StaffLogin} />
        <Route path="/lender-login" component={PartnerLogin} />
        <Route path="/system-status" component={SystemStatus} />
        {/* must stay last before NotFound: only book-<name> pages, everything else is still a 404 */}
        <Route path="/:page">{(params: { page: string }) => (/^book-[a-z0-9]+$/i.test(params.page) ? <Book slug={params.page.slice(5).toLowerCase()} /> : <NotFound />)}</Route>
        <Route component={NotFound} />
      </Switch>
    </MainLayout>
  );
}

export default AppRouter;
