export const users = [
  { id: 'u1', full_name: 'Ana García', role: 'Senior Sales Rep', quota_amount: 120000, avatar_url: 'https://i.pravatar.cc/150?u=a042581f4e29026024d' },
  { id: 'u2', full_name: 'Luis Martínez', role: 'Sales Executive', quota_amount: 100000, avatar_url: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
  { id: 'u3', full_name: 'Carlos López', role: 'Account Manager', quota_amount: 85000, avatar_url: 'https://i.pravatar.cc/150?u=a04258114e29026702d' },
];

export const stages = [
  { id: 's1', name: 'Prospect', display_order: 1 },
  { id: 's2', name: 'Lead', display_order: 2 },
  { id: 's3', name: 'Negotiation', display_order: 3 },
  { id: 's4', name: 'Closing', display_order: 4 },
];

export const customers = [
  { id: 'c1', company_name: 'Acme Corp', industry: 'Manufacturing', contact_person: 'John Doe', email: 'john@acme.corp', phone: '+1 555-0100' },
  { id: 'c2', company_name: 'GlobalTech', industry: 'Technology', contact_person: 'Sarah Smith', email: 'sarah@globaltech.inc', phone: '+1 555-0101' },
  { id: 'c3', company_name: 'CloudSync', industry: 'Software', contact_person: 'Mike Johnson', email: 'mike@cloudsync.io', phone: '+1 555-0102' },
  { id: 'c4', company_name: 'Financia Ltd', industry: 'Finance', contact_person: 'Emma Davis', email: 'emma@financia.ltd', phone: '+1 555-0103' },
  { id: 'c5', company_name: 'EduTech Inc', industry: 'Education', contact_person: 'David Brown', email: 'david@edutech.inc', phone: '+1 555-0104' },
  { id: 'c6', company_name: 'Retail Group', industry: 'Retail', contact_person: 'Lisa Wilson', email: 'lisa@retail.group', phone: '+1 555-0105' },
  { id: 'c7', company_name: 'FastShip', industry: 'Logistics', contact_person: 'James Taylor', email: 'james@fastship.net', phone: '+1 555-0106' },
  { id: 'c8', company_name: 'HealthPlus', industry: 'Healthcare', contact_person: 'Mary Anderson', email: 'mary@healthplus.med', phone: '+1 555-0107' },
  { id: 'c9', company_name: 'AdMakers', industry: 'Marketing', contact_person: 'William Thomas', email: 'will@admakers.ag', phone: '+1 555-0108' },
  { id: 'c10', company_name: 'SmartHome', industry: 'Consumer Electronics', contact_person: 'Richard Jackson', email: 'richard@smarthome.io', phone: '+1 555-0109' },
  { id: 'c11', company_name: 'AutoMotive', industry: 'Automotive', contact_person: 'Charles White', email: 'charles@automotive.cars', phone: '+1 555-0110' },
  { id: 'c12', company_name: 'AgriCorp', industry: 'Agriculture', contact_person: 'Patricia Harris', email: 'patricia@agricorp.farm', phone: '+1 555-0111' },
  { id: 'c13', company_name: 'FlyHigh', industry: 'Travel', contact_person: 'Linda Martin', email: 'linda@flyhigh.travel', phone: '+1 555-0112' },
  { id: 'c14', company_name: 'CyberShield', industry: 'Cybersecurity', contact_person: 'Paul Thompson', email: 'paul@cybershield.sec', phone: '+1 555-0113' },
  { id: 'c15', company_name: 'QuickBite', industry: 'Food Delivery', contact_person: 'Mark Garcia', email: 'mark@quickbite.food', phone: '+1 555-0114' },
  { id: 'c16', company_name: 'HomeFinders', industry: 'Real Estate', contact_person: 'Elizabeth Martinez', email: 'liz@homefinders.re', phone: '+1 555-0115' },
  { id: 'c17', company_name: 'CoinTrade', industry: 'Cryptocurrency', contact_person: 'Thomas Robinson', email: 'tom@cointrade.crypto', phone: '+1 555-0116' },
  { id: 'c18', company_name: 'ViewTime', industry: 'Entertainment', contact_person: 'Jennifer Clark', email: 'jenny@viewtime.tv', phone: '+1 555-0117' },
  { id: 'c19', company_name: 'FitLife', industry: 'Health & Fitness', contact_person: 'Daniel Rodriguez', email: 'daniel@fitlife.fit', phone: '+1 555-0118' },
  { id: 'c20', company_name: 'HappyPaws', industry: 'Pet Services', contact_person: 'Margaret Lewis', email: 'margaret@happypaws.pets', phone: '+1 555-0119' },
  { id: 'c21', company_name: 'LawFirm Partners', industry: 'Legal', contact_person: 'Anthony Lee', email: 'anthony@lawfirm.law', phone: '+1 555-0120' },
  { id: 'c22', company_name: 'EduKids', industry: 'Education', contact_person: 'Susan Walker', email: 'susan@edukids.edu', phone: '+1 555-0121' },
  { id: 'c23', company_name: 'EcoEnergy', industry: 'Energy', contact_person: 'Steven Hall', email: 'steven@ecoenergy.green', phone: '+1 555-0122' },
  { id: 'c24', company_name: 'CraftBrew', industry: 'Food & Beverage', contact_person: 'Karen Allen', email: 'karen@craftbrew.beer', phone: '+1 555-0123' },
  { id: 'c25', company_name: 'StayWell', industry: 'Hospitality', contact_person: 'Brian Young', email: 'brian@staywell.hotel', phone: '+1 555-0124' },
];

export const deals = [
  { id: 'd1', title: 'Acme Corp ERP Implementation', customer_id: 'c1', owner_id: 'u1', stage_id: 's4', amount: 45000, status: 'won', expected_close_date: '2026-04-15' },
  { id: 'd2', title: 'GlobalTech Security Audit', customer_id: 'c2', owner_id: 'u2', stage_id: 's3', amount: 12000, status: 'open', expected_close_date: '2026-05-20' },
  { id: 'd3', title: 'CloudSync Cloud Migration', customer_id: 'c3', owner_id: 'u3', stage_id: 's2', amount: 25000, status: 'open', expected_close_date: '2026-06-10' },
  { id: 'd4', title: 'Financia Software Licenses', customer_id: 'c4', owner_id: 'u1', stage_id: 's4', amount: 8000, status: 'won', expected_close_date: '2026-03-05' },
  { id: 'd5', title: 'EduTech LMS Portal', customer_id: 'c5', owner_id: 'u2', stage_id: 's1', amount: 15500, status: 'open', expected_close_date: '2026-07-01' },
  { id: 'd6', title: 'Retail CRM Upgrade', customer_id: 'c6', owner_id: 'u3', stage_id: 's3', amount: 35000, status: 'lost', expected_close_date: '2026-02-15' },
  { id: 'd7', title: 'Logistics API Integration', customer_id: 'c7', owner_id: 'u1', stage_id: 's2', amount: 18000, status: 'open', expected_close_date: '2026-05-25' },
  { id: 'd8', title: 'HealthPlus App Development', customer_id: 'c8', owner_id: 'u2', stage_id: 's4', amount: 55000, status: 'won', expected_close_date: '2026-04-28' },
  { id: 'd9', title: 'Marketing Analytics Dashboard', customer_id: 'c9', owner_id: 'u3', stage_id: 's3', amount: 21000, status: 'open', expected_close_date: '2026-06-15' },
  { id: 'd10', title: 'SmartHome IoT Platform', customer_id: 'c10', owner_id: 'u1', stage_id: 's1', amount: 42000, status: 'open', expected_close_date: '2026-08-10' },
  { id: 'd11', title: 'AutoMotive Dealership System', customer_id: 'c11', owner_id: 'u2', stage_id: 's4', amount: 38000, status: 'won', expected_close_date: '2026-01-20' },
  { id: 'd12', title: 'AgriCorp Supply Chain', customer_id: 'c12', owner_id: 'u3', stage_id: 's2', amount: 29000, status: 'lost', expected_close_date: '2026-03-30' },
  { id: 'd13', title: 'TravelBooking Redesign', customer_id: 'c13', owner_id: 'u1', stage_id: 's3', amount: 16500, status: 'open', expected_close_date: '2026-05-18' },
  { id: 'd14', title: 'CyberShield Endpoint Protection', customer_id: 'c14', owner_id: 'u2', stage_id: 's4', amount: 75000, status: 'won', expected_close_date: '2026-04-10' },
  { id: 'd15', title: 'FoodDelivery Dispatch App', customer_id: 'c15', owner_id: 'u3', stage_id: 's1', amount: 19500, status: 'open', expected_close_date: '2026-07-22' },
  { id: 'd16', title: 'RealEstate VR Tours', customer_id: 'c16', owner_id: 'u1', stage_id: 's2', amount: 11000, status: 'open', expected_close_date: '2026-06-05' },
  { id: 'd17', title: 'CryptoExchange Backend', customer_id: 'c17', owner_id: 'u2', stage_id: 's4', amount: 62000, status: 'won', expected_close_date: '2026-02-28' },
  { id: 'd18', title: 'Streaming Video Platform', customer_id: 'c18', owner_id: 'u3', stage_id: 's3', amount: 85000, status: 'open', expected_close_date: '2026-05-30' },
  { id: 'd19', title: 'Fitness Tracker Sync', customer_id: 'c19', owner_id: 'u1', stage_id: 's1', amount: 14000, status: 'lost', expected_close_date: '2026-04-05' },
  { id: 'd20', title: 'PetCare Booking System', customer_id: 'c20', owner_id: 'u2', stage_id: 's2', amount: 9500, status: 'open', expected_close_date: '2026-06-25' },
  { id: 'd21', title: 'LegalDoc Automation', customer_id: 'c21', owner_id: 'u3', stage_id: 's4', amount: 27500, status: 'won', expected_close_date: '2026-03-12' },
  { id: 'd22', title: 'EduKids Mobile App', customer_id: 'c22', owner_id: 'u1', stage_id: 's3', amount: 22000, status: 'open', expected_close_date: '2026-05-12' },
  { id: 'd23', title: 'EcoEnergy Data Analytics', customer_id: 'c23', owner_id: 'u2', stage_id: 's1', amount: 33000, status: 'open', expected_close_date: '2026-08-01' },
  { id: 'd24', title: 'Brewery Inventory Management', customer_id: 'c24', owner_id: 'u3', stage_id: 's4', amount: 17000, status: 'won', expected_close_date: '2026-04-20' },
  { id: 'd25', title: 'Hotel Booking API', customer_id: 'c25', owner_id: 'u1', stage_id: 's2', amount: 41000, status: 'open', expected_close_date: '2026-07-15' },
];

export const getDealsWithDetails = () => {
  return deals.map(deal => {
    const customer = customers.find(c => c.id === deal.customer_id);
    return {
      ...deal,
      customer_name: customer ? customer.company_name : 'Unknown',
      customer,
      owner: users.find(u => u.id === deal.owner_id),
      stage: stages.find(s => s.id === deal.stage_id)
    };
  });
};
