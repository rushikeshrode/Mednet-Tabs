package com.rush.service;

import org.springframework.scheduling.annotation.SchedulingConfigurer;
import org.springframework.scheduling.config.ScheduledTaskRegistrar;
import org.springframework.scheduling.support.CronTrigger;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Service
public class DynamicCronService implements SchedulingConfigurer {

    private String cron = "*/10 * * * * *";

    // 🔥 CHANGE: store logs
    private List<String> logs = new ArrayList<>();

    public void setCron(String cron) {
        this.cron = cron;
    }

    public String getCron() {
        return cron;
    }

    public List<String> getLogs() {
        return logs;
    }

    @Override
    public void configureTasks(ScheduledTaskRegistrar registrar) {

        registrar.addTriggerTask(
                () -> {

                    String msg = "Hello World @ " + new Date();

                    System.out.println(msg);

                    // 🔥 ADD TO LOG LIST
                    logs.add(msg);

                    // Optional: keep only last 50 logs
                    if (logs.size() > 50) {
                        logs.remove(0);
                    }

                },
                triggerContext -> new CronTrigger(cron).nextExecutionTime(triggerContext)
        );
    }
}