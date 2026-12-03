import type { AreaChecklist, AreaIndustry } from "./locations";

export const locationContent = {
  yelahanka: {
    title: "Digital Marketing Agency in Yelahanka, Bangalore",
    painHeading: "Can nearby customers find and visit your business?",
    painPoints: [
      ["Your hours differ across Google and your website", "If customers arrive after closing or call an old number, check the details they see before they leave home."],
      ["People can’t find the entrance", "Make the address, map pin and any verified entrance instructions easy to find on mobile."],
      ["You get calls for services you don’t provide", "Give each main service a clear description and check which search terms bring the calls."],
    ],
    industries: [
      ["Clinics", "Show the services available and how to confirm an appointment before visiting.", "dentist in Yelahanka New Town"],
      ["Salons", "Make service choices and booking availability clear before someone calls.", "salon in Yelahanka"],
      ["Home services", "Make it easy to describe the repair and check whether a technician can visit.", "AC repair in Yelahanka"],
    ],
  },
  whitefield: {
    title: "Digital Marketing Agency in Whitefield, Bangalore",
    painHeading: "Do workplace and residential leads reach the right team?",
    painPoints: [
      ["Office enquiries sit in a household booking inbox", "Send requests that need a facilities contact or site survey to the team that can handle them."],
      ["Your form asks everyone the same questions", "An office manager may need to specify floor area and access hours. A homeowner may only need to give the property type and contact details."],
      ["Reports show leads without showing quote quality", "Record commercial and residential leads separately and compare how many become quotes."],
    ],
    industries: [
      ["Commercial cleaning", "Ask for the premises size and whether work needs to happen outside office hours.", "office cleaning in Whitefield"],
      ["Home interiors", "Collect property type, handover stage and the rooms included in the project.", "home interiors in Whitefield"],
      ["Dental practices", "Give treatment and appointment enquiries a direct path from the relevant service page.", "dental clinic in Whitefield"],
    ],
  },
  indiranagar: {
    title: "Digital Marketing Agency in Indiranagar, Bangalore",
    painHeading: "What stops a customer from booking or walking in?",
    painPoints: [
      ["Customers find an outdated menu or service list", "Check that the profile and website point to information staff can honour today."],
      ["The booking request feels incomplete", "Tell people when a reservation is confirmed and what to do if they need to change it."],
      ["A promotion sends everyone to your homepage", "Link to the offer or appointment page so mobile visitors can act while the details are fresh."],
    ],
    industries: [
      ["Cafés", "Show current opening hours, the menu and whether tables can be reserved.", "café in Indiranagar"],
      ["Salons", "Help visitors choose a treatment and request an available slot.", "salon in Indiranagar"],
      ["Physiotherapy clinics", "Explain the first appointment and give patients a way to contact reception.", "physiotherapy clinic in Indiranagar"],
    ],
  },
  "hsr-layout": {
    title: "Digital Marketing Agency in HSR Layout, Bangalore",
    painHeading: "Can you confirm coverage before promising a visit?",
    painPoints: [
      ["A lead gives you only a neighbourhood name", "Ask for a sector or PIN code early when your crew has firm coverage boundaries."],
      ["The same enquiry comes in through two channels", "Keep the location and requested service with the conversation when a form lead moves to WhatsApp."],
      ["Requests outside your route use up call time", "Mark those requests separately and use that information when refining paid targeting."],
    ],
    industries: [
      ["Home cleaning", "Collect the sector, property size and the work needed before offering a price.", "home cleaning in HSR Layout"],
      ["Appliance repair", "Combine the coverage question with the appliance model and repair issue.", "AC service in HSR Layout"],
      ["Dental practices", "Show where the clinic is in relation to the sector named in the search.", "dentist in HSR Layout Sector 2"],
    ],
  },
  "electronic-city": {
    title: "Digital Marketing Agency in Electronic City, Bangalore",
    painHeading: "Do your ads match the phases you can serve?",
    painPoints: [
      ["Customers assume both phases have the same availability", "Explain any confirmed differences in service or visit windows on the page where people enquire."],
      ["The ad makes a broader promise than the booking team can meet", "Check that your campaign, quote page and phone instructions describe the same coverage."],
      ["You can’t tell which phase produced booked work", "Record the phase on eligible enquiries and compare booked jobs before widening the campaign."],
    ],
    industries: [
      ["Appliance repair", "State which appliances can be serviced and let visitors ask for a Phase 1 appointment.", "appliance repair in Electronic City Phase 1"],
      ["Dental practices", "Give patients the clinic address and a direct booking option for the Phase 2 location.", "dentist in Electronic City Phase 2"],
      ["Office cleaning", "Ask for building location and cleaning hours before arranging a survey.", "office cleaning in Electronic City"],
    ],
  },
  koramangala: {
    title: "Digital Marketing Agency in Koramangala, Bangalore",
    painHeading: "Are customers reaching the branch that can help them?",
    painPoints: [
      ["Your booking button sends customers to the wrong outlet", "Put the branch name on the booking page and repeat it in the confirmation."],
      ["An offer appears at branches that can’t honour it", "Connect the ad and service page to the location with the staff, stock or slots to deliver it."],
      ["Pickup questions keep reaching the central inbox", "Send the customer’s branch choice and collection details to the team handling the order."],
    ],
    industries: [
      ["Salons", "Attach the block and branch to the treatment and stylist booking.", "salon in Koramangala 5th Block"],
      ["Event venues", "Show capacity, available dates and who handles visits for the specific venue.", "event space in Koramangala"],
      ["Fitness studios", "Make class times and trial bookings specific to the studio the visitor selected.", "fitness studio in Koramangala"],
    ],
  },
  "manyata-tech-park": {
    title: "Digital Marketing Agency near Manyata Tech Park",
    painHeading: "Can your team quote and arrange a workplace visit?",
    painPoints: [
      ["Requests arrive without a building or onsite contact", "Collect the company, building and contact details that a field team needs to coordinate access."],
      ["The requester can’t approve the work", "Explain when a facilities or procurement contact needs to join before you confirm a survey or quote."],
      ["Gate instructions get lost before the visit", "Keep access notes and the next action with the enquiry so the person attending can see them."],
    ],
    industries: [
      ["Corporate catering", "Ask for the date, headcount, delivery point and whether the organiser needs setup.", "corporate catering near Manyata Tech Park"],
      ["Office IT support", "Collect the problem, urgency and onsite contact so a technician can assess the request.", "office IT support near Manyata Tech Park"],
      ["Meeting venues", "Show room capacity and equipment, then ask for the session time and group size.", "meeting rooms near Manyata Tech Park"],
    ],
  },
} as const satisfies Record<string, {
  title: string;
  painHeading: string;
  painPoints: readonly AreaChecklist[];
  industries: readonly AreaIndustry[];
}>;
