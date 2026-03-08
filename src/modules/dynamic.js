const NOT_FOUND_MESSAGE = "Plugin not found";

const dynamic = async () => {
  const pluginName = process.argv[2];

  try {
    const plugin = await import(`./plugins/${pluginName}.js`);
    console.log(plugin.run());
  } catch (error) {
    console.error(`${NOT_FOUND_MESSAGE} \n${error.message}`);
    process.exit(1);
  }
};

await dynamic();
