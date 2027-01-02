// Editorial destination guide, independent of actual package availability.
export const REGIONS=[
 {name:'Europe',image:0,feature:'Paris · France'},
 {name:'Asia',image:1,feature:'Tokyo · Japan'},
 {name:'Africa',image:2,feature:'African savanna'},
 {name:'North America',image:3,feature:'New York · United States'},
 {name:'South America',image:4,feature:'Machu Picchu · Peru'},
 {name:'Oceania',image:5,feature:'Sydney · Australia'}
];
export const GUIDE=[
 ['Paris','France','Europe','City & heritage'],['Rome','Italy','Europe','Culture & heritage'],['London','United Kingdom','Europe','City & culture'],['Barcelona','Spain','Europe','City & coast'],['Amsterdam','Netherlands','Europe','City & culture'],['Istanbul','Türkiye','Europe','Culture & heritage'],
 ['Tokyo','Japan','Asia','City & culture'],['Beijing','China','Asia','City & heritage'],['Singapore','Singapore','Asia','City & nature'],['Dubai','United Arab Emirates','Asia','City & coast'],['Bangkok','Thailand','Asia','Culture & city'],['Kuala Lumpur','Malaysia','Asia','City & culture'],['Seoul','South Korea','Asia','City & culture'],['Doha','Qatar','Asia','City & culture'],['Bali','Indonesia','Asia','Coast & nature'],['Malé','Maldives','Asia','Beach & coast'],['Riyadh','Saudi Arabia','Asia','City & heritage'],
 ['Mogadishu','Somalia','Africa','City & coast'],['Kismayo','Somalia','Africa','Coast & nature'],['Bosaso','Somalia','Africa','City & coast'],['Berbera','Somalia','Africa','Coast & heritage'],['Hargeisa','Somalia','Africa','City & culture'],['Borama','Somalia','Africa','Nature & landscapes'],['Garowe','Somalia','Africa','Culture & city'],['Beledweyne','Somalia','Africa','River & nature'],['Baidoa','Somalia','Africa','Culture & landscapes'],['Nairobi','Kenya','Africa','City & wildlife'],['Cairo','Egypt','Africa','Culture & heritage'],['Cape Town','South Africa','Africa','Coast & mountains'],['Marrakech','Morocco','Africa','Culture & heritage'],['Zanzibar','Tanzania','Africa','Coast & culture'],['Kigali','Rwanda','Africa','City & nature'],
 ['New York','United States','North America','City & culture'],['Toronto','Canada','North America','City & nature'],['Cancún','Mexico','North America','Beach & coast'],['Vancouver','Canada','North America','City & mountains'],['Havana','Cuba','North America','Culture & heritage'],
 ['Rio de Janeiro','Brazil','South America','City & coast'],['Machu Picchu','Peru','South America','Heritage & mountains'],['Buenos Aires','Argentina','South America','City & culture'],['Cartagena','Colombia','South America','Coast & heritage'],['Santiago','Chile','South America','City & mountains'],
 ['Sydney','Australia','Oceania','City & coast'],['Melbourne','Australia','Oceania','City & culture'],['Auckland','New Zealand','Oceania','City & nature'],['Queenstown','New Zealand','Oceania','Mountains & adventure'],['Nadi','Fiji','Oceania','Coast & nature']
];
export const WORLD_POS=['0% 0%','50% 0%','100% 0%','0% 100%','50% 100%','100% 100%'];
export const normalizeSearch=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export const countryList=(region='')=>[...new Set(GUIDE.filter(d=>!region||d[2]===region).map(d=>d[1]))].sort();
export function filterDestinations({q='',region='',country=''}={}){
 const query=normalizeSearch(q);
 return GUIDE.filter(d=>(!region||d[2]===region)&&(!country||d[1]===country)&&normalizeSearch(d.join(' ')).includes(query));
}
