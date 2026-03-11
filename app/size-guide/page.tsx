export default function SizeGuidePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-playfair text-4xl md:text-5xl text-charcoal mb-6">
          Size Guide
        </h1>
        <p className="text-lg text-charcoal/70 mb-12">
          Find your perfect fit with our comprehensive size guide.
        </p>

        <div className="space-y-12">
          {/* Women's Clothing */}
          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-6">Women&rsquo;s Clothing</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-cream">
                    <th className="border border-charcoal/20 px-4 py-3 text-left">Size</th>
                    <th className="border border-charcoal/20 px-4 py-3 text-left">US</th>
                    <th className="border border-charcoal/20 px-4 py-3 text-left">UK</th>
                    <th className="border border-charcoal/20 px-4 py-3 text-left">EU</th>
                    <th className="border border-charcoal/20 px-4 py-3 text-left">Bust (in)</th>
                    <th className="border border-charcoal/20 px-4 py-3 text-left">Waist (in)</th>
                    <th className="border border-charcoal/20 px-4 py-3 text-left">Hips (in)</th>
                  </tr>
                </thead>
                <tbody className="text-charcoal/70">
                  <tr>
                    <td className="border border-charcoal/20 px-4 py-3">XS</td>
                    <td className="border border-charcoal/20 px-4 py-3">0-2</td>
                    <td className="border border-charcoal/20 px-4 py-3">4-6</td>
                    <td className="border border-charcoal/20 px-4 py-3">32-34</td>
                    <td className="border border-charcoal/20 px-4 py-3">31-32</td>
                    <td className="border border-charcoal/20 px-4 py-3">24-25</td>
                    <td className="border border-charcoal/20 px-4 py-3">33-34</td>
                  </tr>
                  <tr>
                    <td className="border border-charcoal/20 px-4 py-3">S</td>
                    <td className="border border-charcoal/20 px-4 py-3">4-6</td>
                    <td className="border border-charcoal/20 px-4 py-3">8-10</td>
                    <td className="border border-charcoal/20 px-4 py-3">36-38</td>
                    <td className="border border-charcoal/20 px-4 py-3">33-34</td>
                    <td className="border border-charcoal/20 px-4 py-3">26-27</td>
                    <td className="border border-charcoal/20 px-4 py-3">35-36</td>
                  </tr>
                  <tr>
                    <td className="border border-charcoal/20 px-4 py-3">M</td>
                    <td className="border border-charcoal/20 px-4 py-3">8-10</td>
                    <td className="border border-charcoal/20 px-4 py-3">12-14</td>
                    <td className="border border-charcoal/20 px-4 py-3">40-42</td>
                    <td className="border border-charcoal/20 px-4 py-3">35-36</td>
                    <td className="border border-charcoal/20 px-4 py-3">28-29</td>
                    <td className="border border-charcoal/20 px-4 py-3">37-38</td>
                  </tr>
                  <tr>
                    <td className="border border-charcoal/20 px-4 py-3">L</td>
                    <td className="border border-charcoal/20 px-4 py-3">12-14</td>
                    <td className="border border-charcoal/20 px-4 py-3">16-18</td>
                    <td className="border border-charcoal/20 px-4 py-3">44-46</td>
                    <td className="border border-charcoal/20 px-4 py-3">37-39</td>
                    <td className="border border-charcoal/20 px-4 py-3">30-32</td>
                    <td className="border border-charcoal/20 px-4 py-3">39-41</td>
                  </tr>
                  <tr>
                    <td className="border border-charcoal/20 px-4 py-3">XL</td>
                    <td className="border border-charcoal/20 px-4 py-3">16-18</td>
                    <td className="border border-charcoal/20 px-4 py-3">20-22</td>
                    <td className="border border-charcoal/20 px-4 py-3">48-50</td>
                    <td className="border border-charcoal/20 px-4 py-3">40-42</td>
                    <td className="border border-charcoal/20 px-4 py-3">33-35</td>
                    <td className="border border-charcoal/20 px-4 py-3">42-44</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Shoes */}
          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-6">Shoes</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-cream">
                    <th className="border border-charcoal/20 px-4 py-3 text-left">US</th>
                    <th className="border border-charcoal/20 px-4 py-3 text-left">UK</th>
                    <th className="border border-charcoal/20 px-4 py-3 text-left">EU</th>
                    <th className="border border-charcoal/20 px-4 py-3 text-left">CM</th>
                  </tr>
                </thead>
                <tbody className="text-charcoal/70">
                  <tr>
                    <td className="border border-charcoal/20 px-4 py-3">5</td>
                    <td className="border border-charcoal/20 px-4 py-3">3</td>
                    <td className="border border-charcoal/20 px-4 py-3">36</td>
                    <td className="border border-charcoal/20 px-4 py-3">22.5</td>
                  </tr>
                  <tr>
                    <td className="border border-charcoal/20 px-4 py-3">6</td>
                    <td className="border border-charcoal/20 px-4 py-3">4</td>
                    <td className="border border-charcoal/20 px-4 py-3">37</td>
                    <td className="border border-charcoal/20 px-4 py-3">23</td>
                  </tr>
                  <tr>
                    <td className="border border-charcoal/20 px-4 py-3">7</td>
                    <td className="border border-charcoal/20 px-4 py-3">5</td>
                    <td className="border border-charcoal/20 px-4 py-3">38</td>
                    <td className="border border-charcoal/20 px-4 py-3">24</td>
                  </tr>
                  <tr>
                    <td className="border border-charcoal/20 px-4 py-3">8</td>
                    <td className="border border-charcoal/20 px-4 py-3">6</td>
                    <td className="border border-charcoal/20 px-4 py-3">39</td>
                    <td className="border border-charcoal/20 px-4 py-3">25</td>
                  </tr>
                  <tr>
                    <td className="border border-charcoal/20 px-4 py-3">9</td>
                    <td className="border border-charcoal/20 px-4 py-3">7</td>
                    <td className="border border-charcoal/20 px-4 py-3">40</td>
                    <td className="border border-charcoal/20 px-4 py-3">26</td>
                  </tr>
                  <tr>
                    <td className="border border-charcoal/20 px-4 py-3">10</td>
                    <td className="border border-charcoal/20 px-4 py-3">8</td>
                    <td className="border border-charcoal/20 px-4 py-3">41</td>
                    <td className="border border-charcoal/20 px-4 py-3">27</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Measurement Tips */}
          <section className="bg-cream p-8 rounded-lg">
            <h2 className="font-semibold text-2xl text-charcoal mb-4">How to Measure</h2>
            <div className="space-y-4 text-charcoal/70">
              <div>
                <h3 className="font-medium text-charcoal mb-2">Bust</h3>
                <p>Measure around the fullest part of your bust, keeping the tape parallel to the floor.</p>
              </div>
              <div>
                <h3 className="font-medium text-charcoal mb-2">Waist</h3>
                <p>Measure around your natural waistline, keeping the tape comfortably loose.</p>
              </div>
              <div>
                <h3 className="font-medium text-charcoal mb-2">Hips</h3>
                <p>Measure around the fullest part of your hips, approximately 8 inches below your waist.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
