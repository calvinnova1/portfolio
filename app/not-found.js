import SiteLayout from "./(site)/layout";
import NotFound from "./(site)/not-found";

// Unmatched URLs outside any segment still get the full site chrome.
export default function RootNotFound() {
  return (
    <SiteLayout>
      <NotFound />
    </SiteLayout>
  );
}
