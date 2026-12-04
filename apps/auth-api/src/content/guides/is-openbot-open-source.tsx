import { Link } from "@tanstack/solid-router";
import { EXTERNAL_LINK_REL, OPENBOT_LINKS } from "../../lib/landing-links";

export function IsOpenBotOpenSource() {
  return (
    <>
      <p>
        Yes, OpenBot is open source. The full code of the desktop app, the server and the mobile app is on{" "}
        <a href={OPENBOT_LINKS.repository} target="_blank" rel={EXTERNAL_LINK_REL}>
          GitHub
        </a>
        . You can read it, build it, change it and run it for free, for any purpose.
      </p>

      <p>
        The license is the{" "}
        <a href={OPENBOT_LINKS.license} target="_blank" rel={EXTERNAL_LINK_REL}>
          MIT License
        </a>
        . It is a standard permissive open source license, so commercial use is allowed out of the box. OpenBot also
        sells optional paid plans for teams and hosted servers, but the code needs no paid license.
      </p>

      <h2>OpenBot license at a glance</h2>

      <table>
        <thead>
          <tr>
            <th>Question</th>
            <th>Answer</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Is the source code public?</td>
            <td>Yes. The code of the apps and the server is on GitHub.</td>
          </tr>
          <tr>
            <td>Which license?</td>
            <td>MIT.</td>
          </tr>
          <tr>
            <td>Can I use it for free?</td>
            <td>Yes, for any purpose.</td>
          </tr>
          <tr>
            <td>Can I change the code?</td>
            <td>Yes, for any purpose.</td>
          </tr>
          <tr>
            <td>Can I share my copy?</td>
            <td>Yes, with the copyright notice and the license text.</td>
          </tr>
          <tr>
            <td>Can my company use it at work?</td>
            <td>Yes, with no separate license needed.</td>
          </tr>
          <tr>
            <td>Do AI agents count as users?</td>
            <td>No. Seats only apply to the optional paid plans with hosted servers.</td>
          </tr>
        </tbody>
      </table>

      <h2>What you can do</h2>

      <p>The MIT License lets you do everything you would expect from an open source project:</p>

      <ul>
        <li>Use OpenBot at home for personal projects.</li>
        <li>Use it at work in a company or another organization.</li>
        <li>Change the code for yourself.</li>
        <li>Share copies, also a fork with your own changes.</li>
        <li>Sell a product built on it.</li>
      </ul>

      <p>
        The only condition is that each copy keeps the copyright notice and the license text. The license also gives a
        patent license.
      </p>

      <h2>What the paid plans add</h2>

      <p>
        The plans are for teams that want hosted servers, seats and support. The full terms are in the{" "}
        <Link to="/commercial-license">OpenBot Commercial License Agreement</Link>, and the current prices are on the{" "}
        <Link to="/pricing">Pricing</Link> page.
      </p>

      <p>
        One seat is for one person, and AI agents do not count as seats. A hosted server is a separate service, so a
        team can also self-host and pay for seats only.
      </p>

      <h2>Why the code is public</h2>

      <p>
        OpenBot runs AI agents that can open files, use a browser and run commands on your computer or server. With the
        source code, you can check what the app does with your data and what it sends to the network. Your workspaces,
        conversations and files stay on the computer that runs OpenBot. The AI provider that you connect gets the
        prompts it needs to do the work.
      </p>

      <h2>Where to find OpenBot on GitHub</h2>

      <p>
        The repository is{" "}
        <a href={OPENBOT_LINKS.repository} target="_blank" rel={EXTERNAL_LINK_REL}>
          github.com/envilope1337/openbot
        </a>
        . The ready-to-use builds for macOS, Windows and Linux are on the{" "}
        <a href={OPENBOT_LINKS.releases} target="_blank" rel={EXTERNAL_LINK_REL}>
          Releases
        </a>{" "}
        page and on the <Link to="/download">Download</Link> page. To run OpenBot on a server, read{" "}
        <Link to="/guides/$slug" params={{ slug: "install-openbot-vps" }}>
          How to install OpenBot on a VPS
        </Link>
        .
      </p>

      <h2>Can I contribute?</h2>

      <p>
        Yes. Open an issue or a pull request on GitHub. You keep the copyright in your work, and a contributed change
        can be merged into the main repository under the same MIT License.
      </p>

      <h2>Frequently asked questions</h2>

      <h3>Is OpenBot really open source?</h3>
      <p>
        Yes. The code is on GitHub under the MIT License, an OSI-approved open source license. You can read it, change
        it and ship it, also commercially.
      </p>

      <h3>What is the MIT License?</h3>
      <p>
        A short permissive license. It gives you the right to use, change and share the software for any purpose, and a
        patent license for the same use. The only thing it requires is keeping the copyright and license notices.
      </p>

      <h3>Can I self-host OpenBot?</h3>
      <p>
        Yes. You can run it on your own computer or on your own server, with no paid plan.
      </p>

      <h3>Can I fork OpenBot and sell it?</h3>
      <p>
        Yes. The MIT License allows a fork, a paid product and a paid service built on the code.
      </p>
    </>
  );
}
